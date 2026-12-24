<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\department;
use App\Models\Project;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\File;
use RealRashid\SweetAlert\Facades\Alert;

/**
 * Admin page to manage the projects shown in "Our Projects" on the homepage:
 * add, edit, delete, and switch a project between Ongoing and Completed.
 * See docs/changes/006-admin-projects.md
 */
class ProjectController extends Controller
{
    // List of projects + the "add project" form
    public function index()
    {
        $projects = Project::with('department')->latest()->get();
        $departments = $this->departments();

        return view('admin.projects.index', compact('projects', 'departments'));
    }

    public function store(Request $request)
    {
        $data = $this->validateProject($request, true);
        $data['thumbnail'] = $this->saveImage($request);

        Project::create($data);

        Alert::success('Saved', 'The project has been added');
        return redirect()->route('admin.projects.index');
    }

    public function edit(Project $project)
    {
        $departments = $this->departments();

        return view('admin.projects.edit', compact('project', 'departments'));
    }

    public function update(Request $request, Project $project)
    {
        $data = $this->validateProject($request, false);

        // Only replace the picture if a new one was chosen
        if ($request->hasFile('thumbnail')) {
            $this->deleteImage($project->thumbnail);
            $data['thumbnail'] = $this->saveImage($request);
        }

        $project->update($data);

        Alert::success('Saved', 'The project has been updated');
        return redirect()->route('admin.projects.index');
    }

    // One-click switch: Ongoing ⇄ Completed
    public function toggleStatus(Project $project)
    {
        $project->status = $project->status === 'completed' ? 'ongoing' : 'completed';
        $project->save();

        Alert::success('Updated', $project->name . ' is now ' . $project->status);
        return redirect()->back();
    }

    public function destroy(Project $project)
    {
        $this->deleteImage($project->thumbnail);
        $project->delete();

        Alert::success('Deleted', 'The project has been removed');
        return redirect()->back();
    }

    // ---------- helpers ----------

    // Departments a project can belong to ("root" is for super admins, not a real department)
    private function departments()
    {
        return department::where('dept_name', '!=', 'root')->orderBy('dept_name')->get();
    }

    private function validateProject(Request $request, bool $isNew): array
    {
        return $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'description' => ['required', 'string', 'max:1000'],
            'status' => ['required', 'in:' . implode(',', Project::STATUSES)],
            'department_id' => ['nullable', 'exists:departments,id'],
            'tools' => ['nullable', 'string', 'max:255'],
            // No SVG on purpose: SVG files can contain scripts
            'thumbnail' => [$isNew ? 'required' : 'nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:1024'],
        ], [
            'name.required' => 'Please enter the project name',
            'description.required' => 'Please describe the project',
            'thumbnail.required' => 'Please choose a picture for the project',
            'thumbnail.mimes' => 'Only .jpg, .png or .webp pictures are allowed',
            'thumbnail.max' => 'The picture should not be bigger than 1MB. Smaller pictures make the website faster.',
        ]);
    }

    // Save the uploaded picture with a name we choose (never trust the uploaded file name)
    private function saveImage(Request $request): string
    {
        $file = $request->file('thumbnail');
        $fileName = 'project_' . time() . '_' . uniqid() . '.' . $file->extension();
        $file->move(public_path(Project::IMAGE_FOLDER), $fileName);

        return $fileName;
    }

    private function deleteImage(?string $fileName): void
    {
        if ($fileName) {
            File::delete(public_path(Project::IMAGE_FOLDER . '/' . basename($fileName)));
        }
    }
}
