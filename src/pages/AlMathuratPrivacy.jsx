const AlMathuratPrivacy = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-lg p-8 md:p-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Privacy Policy for Al-Ma'thurat: Daily Adhkar</h1>
        <p className="text-sm text-gray-600 mb-8"><strong>Last Updated:</strong> 1 January 2027</p>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Summary</h2>
          <p className="text-gray-700 leading-relaxed">
            Al-Ma'thurat: Daily Adhkar is a mobile app by ScaleForgeLabs ("we", "our", or "us") for reading and listening to the morning and evening adhkar. It has no accounts and no ads, and we never sell data. <strong>What you read, play and set stays on your phone.</strong> From version 1.0.5, the app checks for updates over the internet, which sends the small amount of technical data described below.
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
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Checking for Updates</h2>
          <p className="text-gray-700 mb-2">When the app opens, it asks Expo, the service that delivers our updates, whether a newer version is ready. That request sends:</p>
          <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2">
            <li>A random ID for this installation of the app. It does not come from your phone number, an account or your phone's hardware</li>
            <li>The app version and that the phone runs Android</li>
            <li>Your IP address, as with any internet request</li>
            <li>If the app failed to start, the error message and which update failed</li>
          </ul>
          <p className="text-gray-700 leading-relaxed">
            Expo handles this for us. It is used to deliver updates, count installations and find updates that fail. It is not used for advertising. You can read <a href="https://expo.dev/privacy-explained" className="text-blue-600 hover:underline">how Expo handles data</a>.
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
            Clearing the app's data or uninstalling the app removes everything it saved on your phone. This includes the random installation ID; installing the app again creates a new one. To ask about update records held by Expo, email us at the address below.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Children's Privacy</h2>
          <p className="text-gray-700 leading-relaxed">
            The app is suitable for everyone. It does not ask for a name, age or any other personal details from anyone, including children. The update check described above works the same for all users.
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
