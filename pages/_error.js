import StatusPage from '../components/StatusPage';

// Every status without its own page: other 4xx and 5xx codes, and browser-side crashes.
const messages = {
  400: ['Bad request', 'The request could not be understood. Check the address and try again.'],
  401: ['Sign-in required', 'You need to sign in to see this page.'],
  403: ['Access denied', 'You do not have permission to see this page.'],
  405: ['Method not allowed', 'This page does not accept that kind of request.'],
  408: ['Request timed out', 'The request took too long. Please try again.'],
  429: ['Too many requests', 'Please wait a moment before trying again.'],
  502: ['Bad gateway', 'A server in between returned an invalid response. Please try again shortly.'],
  503: ['Service unavailable', 'The site is temporarily unavailable. Please try again shortly.'],
  504: ['Gateway timeout', 'The server took too long to respond. Please try again shortly.'],
};

export default function ErrorPage({ statusCode }) {
  const code = statusCode || 500;
  const [title, message] = messages[code] || (code < 500
    ? ['Request not completed', 'Something was wrong with the request. Start again from the home page.']
    : ['Something went wrong', 'The problem is on this site, not on your side. Please try again in a moment.']);

  return <StatusPage code={code} title={title} message={message} onRetry={code >= 408 ? () => window.location.reload() : undefined} />;
}

ErrorPage.getInitialProps = ({ res, err }) => ({ statusCode: res?.statusCode || err?.statusCode || (err ? 500 : 404) });
