import React from "react";
import Link from "next/link";
import '../../styles/Features.css';

export const metadata = {
    title: "Privacy Policy",
    description: "Cube Crafter privacy policy. Learn what data our Discord bot, website and API collect, how we use it, and how to delete it.",
};

const Policy = () => {
  return (
    <>
      <div className="policy">
        <h1 className="header">Privacy Policy for Cube Crafter</h1>
        <p><strong>Last updated:</strong> December 23, 2026</p>

        <h2>1. Introduction</h2>
        <p>
          This Privacy Policy explains what data Cube Crafter collects, how we use it, who can see it, and how you can get it changed or deleted.
          It covers the Cube Crafter Discord bot, this website, cubecrafter.app, and the Cube Crafter API, api.cubecrafter.app.
        </p>

        <h2>2. Information We Collect</h2>
        <h3>When you use the bot</h3>
        <ul>
          <li><strong>Discord account:</strong> Your Discord user ID and username, and the date we first saved them. We save these when you save a solve or set a reminder.</li>
          <li><strong>Solves:</strong> The puzzle, your time, any penalty (+2 or DNF), and when you saved it. We also store your personal bests, which are calculated from your solves.</li>
          <li><strong>Daily challenge:</strong> Your result and the date of the challenge.</li>
          <li><strong>Reminders:</strong> The time and timezone you choose, whether the reminder is on, and the last day we sent it.</li>
          <li><strong>Command counts:</strong> Which commands are used and when. These records do not say who used them.</li>
          <li><strong>Technical logs:</strong> Your Discord user ID, the ID of the server you are in, the command or button you used, and when.</li>
          <li><strong>Server members:</strong> When someone uses /leaderboard, the bot asks Discord for the list of member IDs in that server, to find who belongs on it. The list is kept in memory for about 5 minutes and is not saved to our database.</li>
        </ul>
        <p>The bot does not read the messages in your server.</p>

        <h3>When you use this website</h3>
        <ul>
          <li><strong>Feature requests:</strong> The category, title and description you send, and your name, email address and Discord username if you choose to add them.</li>
          <li><strong>Website analytics:</strong> The pages visited, the site that linked to us, approximate location, and browser and device type. This uses Vercel Web Analytics, which does not use cookies and gives us only anonymous statistics.</li>
          <li><strong>Theme:</strong> Your light or dark theme choice is saved in your own browser. It is not sent to us.</li>
        </ul>

        <h3>When you use the API</h3>
        <ul>
          <li><strong>IP address:</strong> The API receives your IP address with each request and uses it to limit how many requests one visitor can send. We do not keep a log of requests.</li>
        </ul>
        <p>The demos on our <Link href="/scramble-api">Scramble API page</Link> call the API from your browser, so this applies to them too.</p>

        <h2>3. How We Use Your Information</h2>
        <ul>
          <li><strong>To run the bot:</strong> To time and save your solves, show your history, averages and personal bests, run the daily challenge and its leaderboard, and send the reminders you ask for.</li>
          <li><strong>To fix and improve it:</strong> To find problems, prevent abuse, and see which commands and pages are used.</li>
          <li><strong>To answer you:</strong> To review your feature requests and reply if you leave your contact details.</li>
        </ul>
        <p>We do not sell your personal information.</p>

        <h2>4. What Other Discord Users Can See</h2>
        <ul>
          <li><strong>Replies in a channel:</strong> Some replies, such as those from /stopwatch, /time and /personal_bests, are visible to everyone who can see the channel you use them in.</li>
          <li><strong>Leaderboard:</strong> If you complete the daily challenge, /leaderboard shows your username and result for that day in any server that both you and the bot are in.</li>
        </ul>

        <h2>5. Data Sharing and Disclosure</h2>
        <p>We use these companies to run Cube Crafter. They process data for the purposes listed here:</p>
        <ul>
          <li><strong><a href="https://discord.com/privacy" target="_blank" rel="noopener noreferrer">Discord</a>:</strong> Delivers your commands to the bot and the bot&apos;s replies and reminders to you.</li>
          <li><strong><a href="https://aws.amazon.com/privacy/" target="_blank" rel="noopener noreferrer">Amazon Web Services</a>:</strong> Hosts the bot, its database and its backups, and the API.</li>
          <li><strong><a href="https://vercel.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer">Vercel</a>:</strong> Hosts this website and provides its analytics. Like any web host, it receives your IP address when you visit.</li>
          <li><strong><a href="https://formspree.io/legal/privacy-policy/" target="_blank" rel="noopener noreferrer">Formspree</a>:</strong> Receives and stores the feature requests you send, and may collect technical details such as your IP address.</li>
        </ul>
        <p>Apart from this, and what other Discord users can see (section 4), we share your personal information only if the law requires it or you ask us to.</p>

        <h2>6. Data Storage and Security</h2>
        <ul>
          <li><strong>Bot data:</strong> We keep it until you delete it or ask us to. Leaving a server, or removing the bot from one, does not delete it.</li>
          <li><strong>Technical logs:</strong> These have a size limit, and the oldest entries are deleted to make room for new ones.</li>
          <li><strong>Feature requests:</strong> We keep these in our Formspree account until we delete them.</li>
          <li><strong>Backups:</strong> Deleted data can remain in our backups until those backups are replaced.</li>
        </ul>
        <p>
          We take reasonable measures to protect your data from unauthorized access, alteration, or destruction, and only the people who run Cube Crafter can access it.
          No system is completely secure, so we cannot guarantee absolute security.
        </p>

        <h2>7. Your Rights and How to Delete Your Data</h2>
        <p>You have the right to:</p>
        <ul>
          <li><strong>Access Your Data:</strong> Request a copy of the data we hold about you.</li>
          <li><strong>Delete Your Data:</strong> Request the deletion of your data from our records.</li>
          <li><strong>Update Your Data:</strong> Request corrections to any inaccurate or incomplete data.</li>
        </ul>
        <p>Some of this you can do yourself in Discord:</p>
        <ul>
          <li><strong>/delete_time</strong> deletes one solve from your history, and <strong>/adjust_time</strong> changes its penalty. Daily challenge results are stored separately, so ask us to delete those.</li>
          <li><strong>/reminder disable</strong> stops your reminders. Your time and timezone stay saved unless you ask us to delete them.</li>
        </ul>
        <p>
          For anything else, including deleting everything we hold about you, email <a href="mailto:cubecraftersdiscordcontact@gmail.com">cubecraftersdiscordcontact@gmail.com</a> or
          contact us in our <a href="https://discord.gg/sq4Qa9vavc" target="_blank" rel="noopener noreferrer">community server</a>.
          Include your Discord user ID or username. We may ask you to confirm that the account is yours, and we will then act on your request promptly.
        </p>
        <p>Depending on where you live, you may have other rights under your local privacy law, such as complaining to your data protection authority.</p>

        <h2>8. Age Requirement</h2>
        <p>
          You must be old enough to use Discord in your country, and at least 13, to use Cube Crafter.
          If you believe a younger child has given us personal information, contact us and we will delete it.
        </p>

        <h2>9. Changes to This Privacy Policy</h2>
        <p>We may update this Privacy Policy from time to time. We will post the new version on this page and change the date at the top. Please check it periodically for changes.</p>
      </div>
    </>
  )
}

export default Policy;