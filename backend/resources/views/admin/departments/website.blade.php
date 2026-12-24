@extends('layouts.admin')
@section('content')
    {{-- Edit how a department looks on the public website. See docs/changes/008-departments-from-database.md --}}
    <div class="container py-5">
        <a href="{{ route('departments') }}" class="text-decoration-none">&larr; Back to departments</a>
        <h1 class="colorIcon mt-3">{{ ucwords($department->dept_name) }}: website page</h1>
        <p class="text-muted">
            This is what visitors see on the homepage card and on the department's own page
            (<code>/departments/{{ $department->slug }}</code>).
        </p>
        <hr>

        <div class="row g-5">
            <div class="col-12 col-lg-8">
                <form action="{{ route('admin.departments.website.update', $department) }}" method="POST"
                    enctype="multipart/form-data">
                    @csrf
                    @method('PUT')

                    <div class="mb-3">
                        <label class="form-label" for="tagline">Tagline <small class="text-muted">(one short line, shown on the homepage card)</small></label>
                        <input type="text" id="tagline" name="tagline" maxlength="160"
                            class="form-control @error('tagline') is-invalid @enderror"
                            value="{{ old('tagline', $department->tagline) }}">
                        @error('tagline') <span class="invalid-feedback"><strong>{{ $message }}</strong></span> @enderror
                    </div>

                    <div class="mb-3">
                        <label class="form-label" for="dept_description">About the department</label>
                        <textarea id="dept_description" name="dept_description" rows="5" maxlength="2000"
                            class="form-control @error('dept_description') is-invalid @enderror">{{ old('dept_description', $department->dept_description) }}</textarea>
                        @error('dept_description') <span class="invalid-feedback"><strong>{{ $message }}</strong></span> @enderror
                    </div>

                    <div class="mb-3">
                        <label class="form-label" for="highlights">What members will learn <small class="text-muted">(one per line)</small></label>
                        <textarea id="highlights" name="highlights" rows="5" maxlength="2000"
                            class="form-control @error('highlights') is-invalid @enderror">{{ old('highlights', $department->highlights) }}</textarea>
                        @error('highlights') <span class="invalid-feedback"><strong>{{ $message }}</strong></span> @enderror
                    </div>

                    <div class="mb-4">
                        <label class="form-label" for="thumbnail">New picture <small class="text-muted">(leave empty to keep the current one)</small></label>
                        <input type="file" id="thumbnail" name="thumbnail" accept=".jpg,.jpeg,.png,.webp"
                            class="form-control @error('thumbnail') is-invalid @enderror">
                        @error('thumbnail') <span class="invalid-feedback"><strong>{{ $message }}</strong></span> @enderror
                        <small class="text-muted">JPG, PNG or WEBP, up to 1MB, landscape (about 1200 × 750). Keep it small so the site stays fast.</small>
                    </div>

                    <button type="submit" class="btn btn-success">Save</button>
                </form>
            </div>

            <div class="col-12 col-lg-4">
                <h5>Current picture</h5>
                @if ($department->thumbnail)
                    <img src="{{ asset('images/departments/' . $department->thumbnail) }}" alt=""
                        class="img-fluid rounded shadow mb-3">
                    @unless (str_starts_with($department->thumbnail, 'defaults/'))
                        <form action="{{ route('admin.departments.website.reset', $department) }}" method="POST"
                            onsubmit="return confirm('Remove the uploaded picture and use the designed default?')">
                            @csrf
                            @method('DELETE')
                            <button type="submit" class="btn btn-outline-danger btn-sm">Use the default picture</button>
                        </form>
                    @else
                        <p class="text-muted small">This is the club's designed default picture.</p>
                    @endunless
                @else
                    <p class="text-muted">No picture yet. The website shows a plain navy card with an icon.</p>
                @endif
            </div>
        </div>
    </div>
@endsection
