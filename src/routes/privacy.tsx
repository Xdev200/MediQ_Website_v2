import { createFileRoute, Link } from "@tanstack/react-router";
import { ShieldCheck } from "lucide-react";
import { LegalPage } from "@/components/site/legal";
import type { LegalSection } from "@/components/site/legal";
import { SUPPORT_EMAIL } from "@/lib/site";

export const Route = createFileRoute("/privacy")({
  component: PrivacyPage,
  head: () => ({
    meta: [
      { title: "Privacy Policy — MediQ" },
      {
        name: "description",
        content: "How MediQ collects, stores and protects your health data, and the controls you have over it.",
      },
    ],
  }),
});

const SECTIONS: LegalSection[] = [
  {
    id: "introduction",
    title: "Introduction",
    body: (
      <>
        <p>
          Welcome to MediQ. We are committed to protecting your personal health information and your privacy. This
          Privacy Policy explains how we collect, use, store, and share information when you use the MediQ mobile
          application (the "App") and our website.
        </p>
        <p>
          By using the App, you consent to the collection and use of information in accordance with this policy. If you
          do not agree with the terms of this Privacy Policy, please do not access or use the App.
        </p>
        <p>
          Using FitLog, our gym member app? See the <Link to="/fitlog/privacy">FitLog Privacy Policy</Link>.
        </p>
      </>
    ),
  },
  {
    id: "information-we-collect",
    title: "Information We Collect",
    body: (
      <>
        <p>
          To provide you with personalized health tracking and AI insights, we may collect the following categories of
          information:
        </p>
        <h3>A. Health and Vital Sign Data</h3>
        <p>This includes health metrics you log manually or choose to import through integrations, such as:</p>
        <ul>
          <li>Step counts, distance, active minutes, and calorie burn.</li>
          <li>Sleep duration, sleep cycles, and quality score.</li>
          <li>Heart rate, resting heart rate, and heart rate variability (HRV).</li>
          <li>Blood pressure, blood glucose, and oxygen saturation (SpO₂).</li>
          <li>Body temperature, height, weight, waist, body fat, muscle mass, and BMI.</li>
          <li>Workouts and exercise sessions.</li>
          <li>Period, pregnancy, and postpartum details, if you choose to enter them.</li>
          <li>Lab reports you upload and the test results read from them.</li>
        </ul>
        <h3>B. Nutrition Logs</h3>
        <p>
          Nutrition data, including food descriptions, logged meals, estimated macros (proteins, fats, carbs), calories,
          and micronutrient tracking. If you log by voice, your phone's speech service turns your speech into text. That
          service is provided by Apple on iPhone and usually by Google on Android, under their own privacy policies. We
          receive the text, not the recording.
        </p>
        <h3>C. Personal Profile Details</h3>
        <p>
          Details such as age, gender, height, weight, activity levels, and health goals to configure health algorithms,
          calculate BMR/TDEE targets, and personalize AI insights.
        </p>
        <h3>D. Device and Usage Information</h3>
        <ul>
          <li>
            <strong>Device details:</strong> an ID created for your installation of the App, your phone's operating
            system, the app version, and a notification token if you allow notifications.
          </li>
          <li>
            <strong>App events:</strong> a few actions, such as first open, sign-in, joining a gym, and gym check-in.
            They are saved with your account and never include your health records.
          </li>
          <li>
            <strong>Reminder history:</strong> the reminders you receive and tap, so we can limit and time them.
          </li>
        </ul>
        <p>We do not track you across other companies' apps or websites.</p>
      </>
    ),
  },
  {
    id: "wearable-integrations",
    title: "Apple Health & Android Health Connect",
    body: (
      <>
        <p>
          With your permission, MediQ reads health and fitness data from <strong>Apple Health</strong> on iPhone and{" "}
          <strong>Health Connect</strong> on Android. Connecting is optional.
        </p>
        <h3>Apple Health</h3>
        <ul>
          <li>
            <strong>What we read:</strong> steps, walking and running distance, active energy, workouts, heart rate,
            resting heart rate, heart rate variability, sleep, blood oxygen, height, and weight.
          </li>
          <li>
            <strong>Read only:</strong> MediQ does not write anything to Apple Health.
          </li>
          <li>
            <strong>Your control:</strong> you choose which types to share. To change this later, open the Health app on
            your iPhone and review the access given to MediQ. Turning access off stops new data from being read. It does
            not remove data already saved in MediQ, which you can delete in the App.
          </li>
        </ul>
        <h3>Health Connect</h3>
        <ul>
          <li>
            <strong>Your control:</strong> you choose which metrics to sync, and can change this at any time in your
            phone's settings.
          </li>
          <li>
            <strong>Google Play policy:</strong> our use of information received from Health Connect adheres to the
            Health Connect Permissions Policy, including the Limited Use requirements.
          </li>
        </ul>
        <h3>How we use this data</h3>
        <p>
          We use data from Apple Health and Health Connect only to provide MediQ's health and fitness features: showing
          your metrics, calculating your scores and trends, and giving you insights. We save it to your MediQ account on
          our servers. We do not use it for advertising or marketing, and we do not sell it or share it with
          advertisers or data brokers.
        </p>
      </>
    ),
  },
  {
    id: "how-we-use-your-information",
    title: "How We Use Your Information",
    body: (
      <>
        <p>We use the collected data for the following purposes:</p>
        <ul>
          <li>To display and organize your health metrics on your personal dashboard.</li>
          <li>To compute personalized BMR, TDEE, BMI, and Health Scores.</li>
          <li>
            To generate AI-powered insights, spotting weekly or monthly health trends and recommending action plans
            (e.g., activity distribution).
          </li>
          <li>To sync your data, and to send and time reminders and notifications.</li>
          <li>To understand how the App is used and improve it.</li>
        </ul>
      </>
    ),
  },
  {
    id: "data-storage-and-security",
    title: "Data Storage and Security",
    body: (
      <>
        <p>We prioritize the security of your health information:</p>
        <ul>
          <li>
            <strong>Local Storage:</strong> Your health records and credentials can be stored securely on your device.
          </li>
          <li>
            <strong>Cloud Storage:</strong> Your data travels between the App and our servers over encrypted
            connections (HTTPS) and is stored in our cloud databases and file storage.
          </li>
          <li>
            <strong>Access Restrictions:</strong> Administrative access to the underlying database structures is heavily
            restricted and monitored.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "data-sharing-and-disclosure",
    title: "Data Sharing and Disclosure",
    body: (
      <>
        <p>We do not share your health data with any third parties except in the following limited situations:</p>
        <ul>
          <li>
            <strong>With Your Consent:</strong> If you explicitly authorize sharing (for example, with a family member
            or doctor).
          </li>
          <li>
            <strong>Your Gym:</strong> If you join a gym, its owner and trainers can see your name, email, membership
            status, check-ins, logged workouts, body measurement history, and program enrolments. Other members see your
            leaderboard name, score, and streaks only if you turn on the gym leaderboard.
          </li>
          <li>
            <strong>Service Providers:</strong> These companies process data for us, only to run MediQ:
            <ul>
              <li>
                <strong>Amazon Web Services</strong>: sign-in, app servers, and file storage.
              </li>
              <li>
                <strong>Supabase</strong>: the database that stores your profile and health records.
              </li>
              <li>
                <strong>Google Gemini</strong>: reads the lab reports you upload, and estimates nutrition or exercise
                details from the food or exercise name you search for. A lab report may include your name and other
                details printed on it. The App asks your permission first, and you can change your choice in Privacy
                Settings.
              </li>
              <li>
                <strong>Expo</strong>: delivers notifications through Apple and Google, if you allow them.
              </li>
              <li>
                <strong>Apple and Google</strong>: sign-in, if you choose "Continue with Apple" or "Continue with
                Google".
              </li>
            </ul>
            Their servers may be outside India.
          </li>
          <li>
            <strong>Legal Requirements:</strong> If required by law, court order, or governmental authority to protect
            safety or property.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "your-rights-and-choices",
    title: "Your Rights and Choices",
    body: (
      <>
        <p>You have full ownership of your health profile. You can:</p>
        <ul>
          <li>Review and edit your logs, height, weight, and age settings directly inside the App.</li>
          <li>
            Turn off Usage Analytics in the App's privacy settings to stop app events. Reminder history is still kept.
          </li>
          <li>Export your health data as an Excel file from the App's privacy settings.</li>
          <li>
            Delete your health data, or your whole account and its data, from the App's privacy settings. You can also
            email us at the address below and ask us to do it.
          </li>
          <li>
            MediQ and FitLog share one account, so deleting your account removes your data from both apps.
          </li>
          <li>
            If you signed in with Apple, you can also remove MediQ from the Sign in with Apple list in your iPhone's
            Apple Account settings.
          </li>
        </ul>
        <p>
          Some Android versions of the App do not have the Google Gemini permission or the updated Usage Analytics
          setting yet. Until yours does, you can email us at the address below to ask about these choices.
        </p>
      </>
    ),
  },
  {
    id: "contact-us",
    title: "Contact Us",
    body: (
      <>
        <p>If you have any questions or feedback regarding this Privacy Policy, please contact us at:</p>
        <p>
          <strong>Email:</strong> <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
        </p>
      </>
    ),
  },
];

function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="December 29, 2026"
      lead="How MediQ collects, stores and protects your health data — and the control you keep over it."
      icon={ShieldCheck}
      wash="from-wash to-wash-lilac"
      sections={SECTIONS}
    />
  );
}
