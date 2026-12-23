<?php

namespace App\Http\Controllers;

use Artesaos\SEOTools\Facades\SEOMeta;
use Artesaos\SEOTools\Facades\OpenGraph;
use Artesaos\SEOTools\Facades\TwitterCard;
use Artesaos\SEOTools\Facades\JsonLd;
// OR with multi
use Artesaos\SEOTools\Facades\JsonLdMulti;

// OR
use Artesaos\SEOTools\Facades\SEOTools;

use Illuminate\Http\Request;
use App\Models\event;
use App\Models\Comment;
use App\Models\Team_member;

class HomeController extends Controller
{
    /**
     * Create a new controller instance.
     *
     * @return void
     */

    /**
     * Show the application dashboard.
     *
     * @return \Illuminate\Contracts\Support\Renderable
     */
    public function index()
    {
        // Set the title
        SEOTools::setTitle('Home - Your Hub for ICT in Tanzania Universities,MWECAU');

        // Set the description
        SEOTools::setDescription('Join Mwecau ICT Club to enhance your skills in technology. We focus on ICT education and community building in Tanzania Universities.');

        // Set canonical URL
        SEOTools::setCanonical('https://mwecauictclub.ac.tz/');

        // Set Open Graph properties
        SEOTools::opengraph()->setUrl('https://mwecauictclub.ac.tz/');
        SEOTools::opengraph()->setTitle('Mwecau ICT Club - Your Hub for ICT in Tanzania');
        SEOTools::opengraph()->setDescription('Join Mwecau ICT Club to enhance your skills in technology. We focus on ICT education and community building in Tanzania Universities.');
        SEOTools::opengraph()->addProperty('type', 'website');
        SEOTools::opengraph()->addProperty('image', asset('../public/img/logo.png'));

        // Set Twitter Card properties
        SEOTools::twitter()->setTitle('Mwecau ICT Club - Your Hub for ICT in Tanzania Universities');
        SEOTools::twitter()->setDescription('Join Mwecau ICT Club to enhance your skills in technology. We focus on ICT education and community building in Tanzania Universities.');
        SEOTools::opengraph()->addProperty('image', asset('../public/img/logo.png'));

        // Set keywords (Note: Not all search engines use this)
        SEOMeta::addKeyword([
            'mwecauictclub',
            'mwecau',
            'ictclub',
            'Mwenge university ICT',
            'Tanzania ICT clubs',
            'Mwenge university admission',
            'Mwenge university events',
            'MWECAU alumni network',
            'MWECAU faculty of ICT',
            'Mwenge university scholarships',
            'Mwenge university partnerships',
            'Mwenge university facilities',
            'Mwenge university online resources',
            'ICT events in Tanzania',
            'MWECAU innovation lab'
        ]);


        $teamMembers = team_member::all();
        $news = event::all();
        return view('index', compact('news', 'teamMembers'));
    }
    public function about()
    {

        // title
        SEOTools::setTitle('About - Your Hub for ICT in Tanzania Universities,under MWECAU');

        // description
        SEOTools::setDescription('Join Mwecau ICT Club to enhance your skills in technology. We focus on ICT education and community building in Tanzania Universities.');

        // Set canonical URL
        SEOTools::setCanonical(url()->current());

        // Open Graph properties
        SEOTools::opengraph()->setUrl('https://mwecauictclub.ac.tz/about');
        SEOTools::opengraph()->setTitle('Mwecau ICT Club - Your Hub for ICT in Moshi, Kilimanjaro');
        SEOTools::opengraph()->setDescription('Join Mwecau ICT Club to enhance your skills in technology. We focus on ICT education and community building in Moshi, Kilimanjaro.');
        SEOTools::opengraph()->addProperty('type', 'website');
        SEOTools::opengraph()->addProperty('image', 'https://mwecauictclub.ac.tz/../public/img/logo.png');

        // Set Twitter Card properties
        SEOTools::twitter()->setTitle('Mwecau ICT Club - Your Hub for ICT in Tanzania Universities');
        SEOTools::twitter()->setDescription('Join Mwecau ICT Club to enhance your skills in technology. We focus on ICT education and community building in Tanzania Universities.');

        SEOMeta::addKeyword([
            'mwecauictclub',
            'mwecau',
            'ictclub',
            'Mwenge university ICT',
            'Tanzania ICT clubs',
            'Mwenge university admission',
            'Mwenge university events',
            'MWECAU alumni network',
            'MWECAU faculty of ICT',
            'Mwenge university scholarships',
            'Mwenge university partnerships',
            'Mwenge university facilities',
            'Mwenge university online resources',
            'ICT events in Tanzania',
            'MWECAU innovation lab'
        ]);

        $teamMembers = team_member::all();
        return view('about', compact('teamMembers'));
    }
    public function departments()
    {
        // title
        SEOTools::setTitle('Our Divisions - Your Hub for ICT in Tanzania Universities, under MWECAU');

        // description
        SEOTools::setDescription('Join Mwecau ICT Club to enhance your skills in technology. We focus on ICT education and community building in Tanzania Universities.');

        // Set canonical URL
        SEOTools::setCanonical('https://mwecauictclub.ac.tz/divisions');

        // Open Graph properties
        SEOTools::opengraph()->setUrl('https://mwecauictclub.ac.tz/divisions');
        SEOTools::opengraph()->setTitle('Mwecau ICT Club - Your Hub for ICT in Moshi, Kilimanjaro');
        SEOTools::opengraph()->setDescription('Join Mwecau ICT Club to enhance your skills in technology. We focus on ICT education and community building in Moshi, Kilimanjaro.');
        SEOTools::opengraph()->addProperty('type', 'website');
        SEOTools::opengraph()->addProperty('image', 'https://mwecauictclub.ac.tz/../public/img/logo.png');

        // Set Twitter Card properties
        SEOTools::twitter()->setTitle('Mwecau ICT Club - Your Hub for ICT in Moshi, Kilimanjaro');
        SEOTools::twitter()->setDescription('Join Mwecau ICT Club to enhance your skills in technology. We focus on ICT education and community building in Moshi, Kilimanjaro.');
        SEOTools::opengraph()->addProperty('image', 'https://mwecauictclub.ac.tz/../public/img/logo.png');

        // Set keywords (Note: Not all search engines use this)
        SEOMeta::addKeyword([
            'mwecauictclub',
            'mwecau',
            'ictclub',
            'Mwenge university ICT',
            'Tanzania ICT clubs',
            'Mwenge university admission',
            'Mwenge university events',
            'MWECAU alumni network',
            'MWECAU faculty of ICT',
            'Mwenge university scholarships',
            'Mwenge university partnerships',
            'Mwenge university facilities',
            'Mwenge university online resources',
            'ICT events in Tanzania',
            'MWECAU innovation lab'
        ]);
        return view('departments');
    }
    public function contact()
    {

        // Set the title
        SEOTools::setTitle('Contact - Your Hub for ICT in Tanzania Universities, under MWECAUy');

        // Set the description
        SEOTools::setDescription('Join Mwecau ICT Club to enhance your skills in technology. We focus on ICT education and community building in Tanzania Universities.');

        // Set canonical URL
        SEOTools::setCanonical('https://mwecauictclub.ac.tz/contact');

        // Set Open Graph properties
        SEOTools::opengraph()->setUrl('https://mwecauictclub.ac.tz/contact');
        SEOTools::opengraph()->setTitle('Mwecau ICT Club - Your Hub for ICT in Moshi, Kilimanjaro');
        SEOTools::opengraph()->setDescription('Join Mwecau ICT Club to enhance your skills in technology. We focus on ICT education and community building in Tanzania Universities.');
        SEOTools::opengraph()->addProperty('type', 'website');
        SEOTools::opengraph()->addProperty('image', 'https://mwecauictclub.ac.tz/img/logo.png');
        return view('contact');
    }

    public function message(Request $request)
    {

        $request->validate([
            'fullname' => ['required', 'string'],
            'email' => ['required', 'email'],
            'category' => ['required', 'string'],
            'message' => ['required', 'string', 'max:255'],
        ], [
            'fullname.required' => 'Fullname field can\'t be empty',
            'email.required' => 'please enter valid email address',
            'category.required' => 'please select message category',
            'message.required' => 'Message field can\'t be empty'
        ]);

        $comment = new Comment();

        $comment->fullname = $request->fullname;
        $comment->email = $request->email;
        $comment->category =  $request->category;
        $comment->message = $request->message;

        $comment->save();

        toast('Message derived', 'success')->position('bottom-start')->autoClose('6000');
        return redirect()->back();
    }
    //returns the more Detailed page of a specific event
    public function showEventDetails($id)
    {

        SEOTools::setCanonical(url()->current());

        $showEventDetails = Event::findOrFail($id); // Fetch the specific event by ID, or show a 404 if it doesn't exist
        $similarEvents = Event::where('id', '!=', $id)->get(); // Fetch other related events, excluding the current one

        return view('event-details', compact('showEventDetails', 'similarEvents'));
    }

    public function showInner($id)
    {

        $innerEvent = Event::find($id);
        return view('event-details', compact('innerEvent'));
    }
    public function privacyPolicy()
    {

        return view('privacy-policy');
    }
    public function licenceAndUse()
    {

        SEOTools::setCanonical(url()->current());
        return view('licence and use');
    }
    public function programmingDepartment()
    {

        SEOTools::setCanonical(url()->current());
        return view('departments.programming');
    }
    public function graphicsDesigningDepartment()
    {
        SEOTools::setCanonical(url()->current());
        return view('departments.graphics-designing');
    }
    public function networkingDepartment()
    {
        SEOTools::setCanonical(url()->current());
        return view('departments.computer-networking');
    }
    public function cyberDepartment()
    {
        SEOTools::setCanonical(url()->current());
        return view('departments.cyber-security');
    }
    public function maintenanceDepartment()
    {
        SEOTools::setCanonical(url()->current());
        return view('departments.computer-maintenance');
    }
    public function webDepartment()
    {
        SEOTools::setCanonical(url()->current());
        return view('departments.web-development');
    }
}
