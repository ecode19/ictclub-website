{{-- The fields shared by "add project" and "edit project". $project is null when adding. --}}
<div class="row">
    <div class="col-12 col-lg-6 mb-3">
        <label class="form-label" for="name">Project name</label>
        <input type="text" id="name" name="name" class="form-control @error('name') is-invalid @enderror"
            value="{{ old('name', $project->name ?? '') }}" placeholder="e.g. Robotics Project">
        @error('name') <span class="invalid-feedback"><strong>{{ $message }}</strong></span> @enderror
    </div>

    <div class="col-12 col-lg-3 mb-3">
        <label class="form-label" for="status">Status</label>
        <select id="status" name="status" class="form-select @error('status') is-invalid @enderror">
            @php($currentStatus = old('status', $project->status ?? 'ongoing'))
            <option value="ongoing" @selected($currentStatus === 'ongoing')>Ongoing</option>
            <option value="completed" @selected($currentStatus === 'completed')>Completed</option>
        </select>
        @error('status') <span class="invalid-feedback"><strong>{{ $message }}</strong></span> @enderror
    </div>

    <div class="col-12 col-lg-3 mb-3">
        <label class="form-label" for="department_id">Department</label>
        <select id="department_id" name="department_id" class="form-select @error('department_id') is-invalid @enderror">
            @php($currentDepartment = old('department_id', $project->department_id ?? ''))
            <option value="">General (no department)</option>
            @foreach ($departments as $department)
                <option value="{{ $department->id }}" @selected($currentDepartment == $department->id)>
                    {{ ucwords($department->dept_name) }}
                </option>
            @endforeach
        </select>
        @error('department_id') <span class="invalid-feedback"><strong>{{ $message }}</strong></span> @enderror
    </div>

    <div class="col-12 mb-3">
        <label class="form-label" for="description">Short description</label>
        <textarea id="description" name="description" rows="3" maxlength="1000"
            class="form-control @error('description') is-invalid @enderror"
            placeholder="One or two sentences about what the project does">{{ old('description', $project->description ?? '') }}</textarea>
        @error('description') <span class="invalid-feedback"><strong>{{ $message }}</strong></span> @enderror
    </div>

    <div class="col-12 col-lg-6 mb-3">
        <label class="form-label" for="tools">Tools used <small class="text-muted">(separate with commas)</small></label>
        <input type="text" id="tools" name="tools" class="form-control @error('tools') is-invalid @enderror"
            value="{{ old('tools', $project->tools ?? '') }}" placeholder="e.g. Laravel, MySQL, Bootstrap">
        @error('tools') <span class="invalid-feedback"><strong>{{ $message }}</strong></span> @enderror
    </div>

    <div class="col-12 col-lg-6 mb-3">
        <label class="form-label" for="thumbnail">
            Picture
            @isset($project) <small class="text-muted">(leave empty to keep the current one)</small> @endisset
        </label>
        <input type="file" id="thumbnail" name="thumbnail" accept=".jpg,.jpeg,.png,.webp"
            class="form-control @error('thumbnail') is-invalid @enderror">
        @error('thumbnail') <span class="invalid-feedback"><strong>{{ $message }}</strong></span> @enderror
        <small class="text-muted">JPG, PNG or WEBP, up to 1MB. Landscape works best (about 1200 × 750). Tip: WEBP files are much smaller.</small>
    </div>
</div>
