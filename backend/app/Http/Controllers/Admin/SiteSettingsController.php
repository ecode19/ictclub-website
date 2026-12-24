<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\SiteSetting;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\File;
use RealRashid\SweetAlert\Facades\Alert;

/**
 * Admin page for website settings that change what visitors see.
 * Right now: the homepage hero image. See docs/changes/002-admin-hero-image.md
 */
class SiteSettingsController extends Controller
{
    // Uploaded hero images are saved here (inside backend/public)
    const HERO_FOLDER = 'images/site';

    public function edit()
    {
        $heroImage = SiteSetting::getValue('hero_image');
        $heroImageUrl = $heroImage ? asset(self::HERO_FOLDER . '/' . $heroImage) : null;

        return view('admin.site-settings', compact('heroImageUrl'));
    }

    // Replace the hero image with a newly uploaded one
    public function updateHeroImage(Request $request)
    {
        $request->validate([
            // No SVG on purpose: SVG files can contain scripts
            'hero_image' => ['required', 'image', 'mimes:jpg,jpeg,png,webp', 'max:2048'],
        ], [
            'hero_image.required' => 'Please choose an image to upload',
            'hero_image.mimes' => 'Only .jpg, .png or .webp images are allowed',
            'hero_image.max' => 'The image should not be bigger than 2MB',
        ]);

        // Save the new file with a name we choose (never trust the uploaded file name)
        $file = $request->file('hero_image');
        $fileName = 'hero_' . time() . '.' . $file->extension();
        $file->move(public_path(self::HERO_FOLDER), $fileName);

        // Remove the old file, then remember the new one
        $this->deleteHeroFile(SiteSetting::getValue('hero_image'));
        SiteSetting::setValue('hero_image', $fileName);

        Alert::success('Saved', 'The homepage hero image has been updated');
        return redirect()->back();
    }

    // Go back to the built-in designed illustration
    public function resetHeroImage()
    {
        $this->deleteHeroFile(SiteSetting::getValue('hero_image'));
        SiteSetting::setValue('hero_image', null);

        Alert::success('Reset', 'The homepage now shows the default club illustration');
        return redirect()->back();
    }

    private function deleteHeroFile(?string $fileName): void
    {
        if ($fileName) {
            File::delete(public_path(self::HERO_FOLDER . '/' . basename($fileName)));
        }
    }
}
