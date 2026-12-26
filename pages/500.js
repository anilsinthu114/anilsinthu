import StatusPage from '../components/StatusPage';

export default function ServerError() {
  return (
    <StatusPage
      code={500}
      title="Something went wrong"
      message="The problem is on this site, not on your side. Please try again in a moment."
      onRetry={() => window.location.reload()}
    />
  );
}
