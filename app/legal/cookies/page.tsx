
import Navbar from "../../Components/Navbar";
import Footer from "../../Components/Footer";

export default function CookiePolicy() {
return (
<>
<Navbar />

<main className="min-h-screen bg-linear-to-b from-blue-50 via-white to-rose-50">
<section className="mx-auto max-w-5xl px-6 py-16 md:py-24">
<div className="mb-12 text-center">
<span className="inline-block rounded-full bg-purple-100 px-4 py-2 text-sm font-semibold text-purple-700">
Legal
</span>

<h1 className="mt-5 text-4xl font-bold tracking-tight text-gray-900 md:text-5xl">
Cookie Policy
</h1>

<p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-gray-600">
Learn how Matchli may use cookies and similar technologies
to support your experience, maintain security, and improve
our services.
</p>

<p className="mt-4 text-sm text-gray-500">
Effective date: [Insert effective date]
</p>
</div>

<div className="space-y-10 rounded-3xl border border-gray-100 bg-white p-7 shadow-sm md:p-12">
<section>
<h2 className="text-2xl font-bold text-gray-900">
1. What Are Cookies?
</h2>
<p className="mt-4 leading-8 text-gray-600">
Cookies are small text files that websites may store
on your device when you visit them. They help websites
remember information about your visit and support
certain website functions.
</p>
<p className="mt-3 leading-8 text-gray-600">
Similar technologies may include local storage,
session storage, pixels, and other tools that store
or access information on your device.
</p>
</section>

<section>
<h2 className="text-2xl font-bold text-gray-900">
2. How Matchli May Use Cookies
</h2>
<p className="mt-4 leading-8 text-gray-600">
Depending on the features enabled on our website,
Matchli may use cookies and similar technologies
for the following purposes:
</p>
</section>

<section className="rounded-2xl border border-gray-100 p-6">
<h3 className="text-xl font-semibold text-gray-900">
Essential Technologies
</h3>
<p className="mt-3 leading-8 text-gray-600">
These technologies help the website operate. They
may support account authentication, security,
session management, and basic functionality.
</p>
<p className="mt-3 text-sm text-gray-500">
These technologies are necessary for certain
services you request.
</p>
</section>

<section className="rounded-2xl border border-gray-100 p-6">
<h3 className="text-xl font-semibold text-gray-900">
Preferences and Functionality
</h3>
<p className="mt-3 leading-8 text-gray-600">
These technologies may remember choices such as
preferences or settings to make future visits
more convenient.
</p>
</section>

<section className="rounded-2xl border border-gray-100 p-6">
<h3 className="text-xl font-semibold text-gray-900">
Analytics and Performance
</h3>
<p className="mt-3 leading-8 text-gray-600">
If enabled, analytics technologies may help us
understand how visitors use Matchli, identify
technical issues, and improve website performance.
</p>
</section>

<section className="rounded-2xl border border-gray-100 p-6">
<h3 className="text-xl font-semibold text-gray-900">
Advertising and Marketing
</h3>
<p className="mt-3 leading-8 text-gray-600">
If Matchli introduces advertising or marketing
technologies, they may be used to measure campaigns
or provide relevant promotional content, subject
to applicable consent requirements.
</p>
</section>

<section>
<h2 className="text-2xl font-bold text-gray-900">
3. Third-Party Technologies
</h2>
<p className="mt-4 leading-8 text-gray-600">
Some technologies may be provided by third parties
that help us operate Matchli. For example, our
authentication, hosting, database, or payment
providers may use technologies necessary to
deliver their services.
</p>
<p className="mt-3 leading-8 text-gray-600">
Third-party providers may have their own policies
explaining how they use cookies and similar
technologies. We encourage you to review those
policies when applicable.
</p>
</section>

<section>
<h2 className="text-2xl font-bold text-gray-900">
4. Managing Cookies
</h2>
<p className="mt-4 leading-8 text-gray-600">
Most web browsers allow you to view, block, or
delete cookies through their settings. You can
usually find these controls in your browser&apos;s
privacy or security settings.
</p>
<p className="mt-3 leading-8 text-gray-600">
Blocking certain cookies may affect how parts of
Matchli work. For example, some account or session
features may not function correctly without
essential technologies.
</p>
<p className="mt-3 leading-8 text-gray-600">
Where required by law, Matchli will provide
appropriate choices for non-essential cookies
and similar technologies.
</p>
</section>

<section>
<h2 className="text-2xl font-bold text-gray-900">
5. How Long Cookies Last
</h2>
<p className="mt-4 leading-8 text-gray-600">
Session cookies generally expire when you close
your browser. Persistent cookies remain on your
device until they expire or are deleted. The
duration depends on the purpose and configuration
of the specific technology.
</p>
</section>

<section>
<h2 className="text-2xl font-bold text-gray-900">
6. Updates to This Policy
</h2>
<p className="mt-4 leading-8 text-gray-600">
We may update this Cookie Policy when our website
features, technology, or legal requirements change.
Updates will be posted on this page with a revised
effective date.
</p>
</section>

<section className="rounded-2xl bg-purple-50 p-6">
<h2 className="text-2xl font-bold text-gray-900">
7. Contact Us
</h2>
<p className="mt-3 leading-8 text-gray-600">
If you have questions about our use of cookies
or similar technologies, please contact Matchli.
</p>
<a
href="/help/contact"
className="mt-4 inline-flex font-semibold text-purple-700 hover:text-rose-600"
>
Contact Matchli →
</a>
</section>
</div>
</section>
</main>

<Footer />
</>
);
}
