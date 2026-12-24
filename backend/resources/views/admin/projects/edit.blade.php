@extends('layouts.admin')
@section('content')
    {{-- Edit one project. See docs/changes/006-admin-projects.md --}}
    <div class="container py-5">
        <a href="{{ route('admin.projects.index') }}" class="text-decoration-none">&larr; Back to projects</a>
        <h1 class="colorIcon mt-3">Edit project</h1>
        <hr>

        <img src="{{ asset('images/projects/' . $project->thumbnail) }}" alt="Current picture"
            class="rounded shadow mb-4" style="max-height: 180px;">

        <form action="{{ route('admin.projects.update', $project) }}" method="POST" enctype="multipart/form-data">
            @csrf
            @method('PUT')
            @include('admin.projects._form', ['project' => $project])
            <button type="submit" class="btn btn-success">Save changes</button>
        </form>
    </div>
@endsection
