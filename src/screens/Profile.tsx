import { format } from 'date-fns';

export default function Profile() {
  return (
    <div style={{ padding: 32 }}>
      <h1>Profile</h1>
      <p>Joined: {format(new Date(), 'PPP')}</p>
    </div>
  );
}
