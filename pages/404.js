import StatusPage from '../components/StatusPage';

export default function NotFound() {
  return <StatusPage code={404} title="Page not found" message="This page does not exist or has moved. Check the address, or start again from the home page." />;
}
