import StatusPage from '../components/StatusPage';

export default function Success() {
  return <StatusPage code={200} title="Your email draft is ready" message="Send it from your email app to reach me. If no draft opened, use the email address in the contact section." />;
}
