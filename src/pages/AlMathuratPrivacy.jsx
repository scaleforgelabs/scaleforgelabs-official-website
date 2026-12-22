const AlMathuratPrivacy = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-lg p-8 md:p-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Privacy Policy for Al-Ma'thurat: Daily Adhkar</h1>
        <p className="text-sm text-gray-600 mb-8"><strong>Last Updated:</strong> 22 December 2026</p>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Summary</h2>
          <p className="text-gray-700 leading-relaxed">
            Al-Ma'thurat: Daily Adhkar is a mobile app by ScaleForgeLabs ("we", "our", or "us") for reading and listening to the morning and evening adhkar. <strong>We do not collect, share or sell any personal data through the app.</strong> It has no accounts, no ads and no analytics.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">What Stays on Your Phone</h2>
          <p className="text-gray-700 mb-2">The app saves these on your phone so it works the way you left it:</p>
          <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2">
            <li>Your reading settings, such as text size and whether the translation is shown</li>
            <li>Your reminder times</li>
            <li>Your place in the reading and in the recording</li>
          </ul>
          <p className="text-gray-700 leading-relaxed">
            None of this is sent to us. If you have phone backups turned on, your phone's own backup service may include it.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Permissions</h2>
          <ul className="list-disc list-inside text-gray-700 space-y-2">
            <li><strong>Notifications:</strong> To show the morning and evening reminders you turn on</li>
            <li><strong>Alarms and reminders:</strong> To deliver those reminders at the exact time (optional)</li>
            <li><strong>Background audio:</strong> To keep the recitation playing while you use other apps</li>
            <li><strong>Vibration:</strong> For a light buzz while counting adhkar</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Deleting Your Data</h2>
          <p className="text-gray-700 leading-relaxed">
            Clearing the app's data or uninstalling the app removes everything it saved on your phone. We hold no copy, so there is nothing for us to delete.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Children's Privacy</h2>
          <p className="text-gray-700 leading-relaxed">
            The app does not collect data from anyone, including children.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Changes to This Policy</h2>
          <p className="text-gray-700 leading-relaxed">
            If this policy changes, we will update this page and the date at the top.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Contact Us</h2>
          <p className="text-gray-700">
            For privacy questions, email <a href="mailto:hello@scaleforgelabs.com" className="text-blue-600 hover:underline">hello@scaleforgelabs.com</a>.
          </p>
        </section>
      </div>
    </div>
  );
};

export default AlMathuratPrivacy;
