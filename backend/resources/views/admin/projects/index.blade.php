@extends('layouts.admin')
@section('content')
    {{-- Manage the projects shown in "Our Projects" on the homepage. See docs/changes/006-admin-projects.md --}}
    <div class="container py-5">
        <h1 class="colorIcon">Projects</h1>
        <p class="text-muted">These appear in <strong>Our Projects</strong> on the homepage, with an Ongoing or Completed badge.</p>
        <hr>

        {{-- Add a project --}}
        <h4 class="mt-4">Add a project</h4>
        <form action="{{ route('admin.projects.store') }}" method="POST" enctype="multipart/form-data" class="mb-5">
            @csrf
            @include('admin.projects._form', ['project' => null])
            <button type="submit" class="btn btn-success">Add project</button>
        </form>

        {{-- List of projects --}}
        <h4>All projects ({{ $projects->count() }})</h4>
        @if ($projects->isEmpty())
            <p class="alert alert-warning">No projects yet. Add the first one above.</p>
        @else
            <div class="table-responsive">
                <table class="table table-bordered table-striped align-middle">
                    <thead>
                        <tr>
                            <th>Picture</th>
                            <th>Name</th>
                            <th>Department</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        @foreach ($projects as $project)
                            <tr>
                                <td>
                                    <img src="{{ asset('images/projects/' . $project->thumbnail) }}" alt=""
                                        class="rounded" style="width: 80px; height: 50px; object-fit: cover;">
                                </td>
                                <td>{{ $project->name }}</td>
                                <td>{{ $project->department ? ucwords($project->department->dept_name) : 'General' }}</td>
                                <td>
                                    @if ($project->status === 'completed')
                                        <span class="badge bg-warning text-dark">Completed</span>
                                    @else
                                        <span class="badge bg-success">Ongoing</span>
                                    @endif
                                </td>
                                <td class="text-nowrap">
                                    {{-- Switch Ongoing ⇄ Completed --}}
                                    <form action="{{ route('admin.projects.toggle', $project) }}" method="POST" class="d-inline">
                                        @csrf
                                        @method('PATCH')
                                        <button type="submit" class="btn btn-outline-primary btn-sm">
                                            Mark as {{ $project->status === 'completed' ? 'ongoing' : 'completed' }}
                                        </button>
                                    </form>
                                    <a href="{{ route('admin.projects.edit', $project) }}" class="btn btn-warning btn-sm"
                                        title="Edit"><i class="fa fa-pencil"></i></a>
                                    <form action="{{ route('admin.projects.destroy', $project) }}" method="POST" class="d-inline"
                                        onsubmit="return confirm('Delete {{ addslashes($project->name) }}? This cannot be undone.')">
                                        @csrf
                                        @method('DELETE')
                                        <button type="submit" class="btn btn-danger btn-sm" title="Delete"><i class="fa fa-trash"></i></button>
                                    </form>
                                </td>
                            </tr>
                        @endforeach
                    </tbody>
                </table>
            </div>
        @endif
    </div>
@endsection
