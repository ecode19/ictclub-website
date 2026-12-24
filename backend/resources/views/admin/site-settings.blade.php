@extends('layouts.admin')
@section('content')
    {{-- Website settings: lets the admin change the homepage hero image.
         See docs/changes/002-admin-hero-image.md --}}
    <div class="container py-5">
        <h1 class="colorIcon">Website Settings</h1>
        <hr>

        <div class="row g-4 mt-3">
            {{-- Current image --}}
            <div class="col-12 col-lg-6">
                <h4>Homepage hero image</h4>
                <p class="text-muted">
                    This is the big picture next to the headline on the homepage.
                    When no image is uploaded, the site shows its built-in club illustration.
                </p>

                @if ($heroImageUrl)
                    <img src="{{ $heroImageUrl }}" alt="Current hero image" class="img-fluid rounded shadow mb-3"
                        style="max-height: 300px;">

                    <form action="{{ route('admin.site.hero.reset') }}" method="POST"
                        onsubmit="return confirm('Remove this image and go back to the default illustration?')">
                        @csrf
                        @method('DELETE')
                        <button type="submit" class="btn btn-outline-danger">Use default illustration</button>
                    </form>
                @else
                    <div class="alert alert-info">Currently showing the default club illustration.</div>
                @endif
            </div>

            {{-- Upload a new one --}}
            <div class="col-12 col-lg-6">
                <h4>Upload a new image</h4>
                <form action="{{ route('admin.site.hero.update') }}" method="POST" enctype="multipart/form-data">
                    @csrf
                    <input type="file" name="hero_image" accept=".jpg,.jpeg,.png,.webp"
                        class="form-control @error('hero_image') is-invalid @enderror">
                    @error('hero_image')
                        <span class="invalid-feedback" role="alert"><strong>{{ $message }}</strong></span>
                    @enderror
                    <small class="text-muted d-block mt-2">
                        JPG, PNG or WEBP, up to 2MB. Best size: about 1200 × 1000 pixels.
                        A designed graphic works better than a photo.
                    </small>
                    <button type="submit" class="btn btn-warning mt-3">Upload and use on homepage</button>
                </form>
            </div>
        </div>
    </div>
@endsection
