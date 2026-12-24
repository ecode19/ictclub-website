<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\department;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\File;
use RealRashid\SweetAlert\Facades\Alert;

/**
 * Admin page to edit how a department looks on the public website: description, tagline,
 * "what you'll learn" and its picture. (Adding/deleting departments stays on the old Departments page.)
 * See docs/changes/008-departments-from-database.md
 */
class DepartmentWebsiteController extends Controller
{
    public function edit(department $department)
    {
        return view('admin.departments.website', compact('department'));
    }

    public function update(Request $request, department $department)
    {
        $data = $request->validate([
            'dept_description' => ['required', 'string', 'max:2000'],
            'tagline' => ['nullable', 'string', 'max:160'],
            'highlights' => ['nullable', 'string', 'max:2000'],
            // No SVG uploads on purpose: SVG files can contain scripts
            'thumbnail' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:1024'],
        ], [
            'dept_description.required' => 'Please describe the department',
            'thumbnail.mimes' => 'Only .jpg, .png or .webp pictures are allowed',
            'thumbnail.max' => 'The picture should not be bigger than 1MB. Smaller pictures make the website faster.',
        ]);

        if ($request->hasFile('thumbnail')) {
            $this->deleteUploadedImage($department->thumbnail);

            $file = $request->file('thumbnail');
            $fileName = 'department_' . $department->id . '_' . time() . '.' . $file->extension();
            $file->move(public_path(department::IMAGE_FOLDER), $fileName);
            $data['thumbnail'] = $fileName;
        } else {
            unset($data['thumbnail']);
        }

        $department->update($data);

        Alert::success('Saved', ucwords($department->dept_name) . ' has been updated on the website');
        return redirect()->back();
    }

    // Go back to the designed default picture
    public function resetThumbnail(department $department)
    {
        $this->deleteUploadedImage($department->thumbnail);

        $default = 'defaults/' . $department->slug . '.svg';
        $department->thumbnail = File::exists(public_path(department::IMAGE_FOLDER . '/' . $default)) ? $default : null;
        $department->save();

        Alert::success('Reset', 'The default picture is back');
        return redirect()->back();
    }

    // Delete an uploaded picture, but never the designed defaults
    private function deleteUploadedImage(?string $fileName): void
    {
        if ($fileName && !str_starts_with($fileName, 'defaults/')) {
            File::delete(public_path(department::IMAGE_FOLDER . '/' . basename($fileName)));
        }
    }
}
