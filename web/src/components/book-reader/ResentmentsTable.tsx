export function ResentmentsTable() {
  return (
    <table className="divide-y-2 divide-taupe-600 my-4">
      <thead>
        <tr>
          <th className="min-w-1/4 py-4">
            <i className="font-normal font-italic text-base">I’m resentful at:</i>
          </th>
          <th className="max-w-2xs py-4">
            <i className="font-normal font-italic text-base">The Cause</i>
          </th>
          <th className="py-4">
            <i className="font-normal font-italic text-base">Affects my:</i>
          </th>
        </tr>
      </thead>
      <tbody className="table-auto divide-y-2 divide-taupe-600">
        <tr>
          <td rowSpan={6}>Mr. Brown</td>
          <td rowSpan={2} className="max-w-2xs px-4 py-2">
            His attention to my wife.
          </td>
          <td className="py-2">Sex relations.</td>
        </tr>
        <tr>
          <td className="py-2">Self-esteem (fear)</td>
        </tr>
        <tr>
          <td rowSpan={2} className="max-w-2xs px-4 py-2">
            Told my wife of my mistress.
          </td>
          <td className="py-2">Sex relations.</td>
        </tr>
        <tr>
          <td className="py-2">Self-esteem (fear)</td>
        </tr>
        <tr>
          <td rowSpan={2} className="max-w-2xs px-4 py-2">
            Brown may get my job at the office.
          </td>
          <td className="py-2">Security.</td>
        </tr>
        <tr>
          <td className="py-2">Self-esteem (fear)</td>
        </tr>

        <tr>
          <td rowSpan={2}>Mrs. Jones</td>
          <td rowSpan={2} className="max-w-2xs px-4 py-4">
            She's a nut — she snubbed me. She committed her husband for drinking. He's my friend. She's a gossip.
          </td>
          <td className="py-2">Personal relationship.</td>
        </tr>
        <tr>
          <td className="py-2">Self-esteem (fear)</td>
        </tr>

        <tr>
          <td rowSpan={2}>My employer</td>
          <td rowSpan={2} className="max-w-2xs px-4 py-2">
            Unreasonable — Unjust — Overbearing — Threatens to fire me for drinking and padding my expense account.
          </td>
          <td className="py-2">Self-esteem (fear)</td>
        </tr>
        <tr>
          <td className="py-2">Security.</td>
        </tr>

        <tr>
          <td rowSpan={2}>My wife</td>
          <td className="max-w-2xs px-4 py-2">Misunderstands and nags. Likes Brown. </td>
          <td className="py-2">Pride — Personal sex relations</td>
        </tr>
        <tr>
          <td className="max-w-2xs px-4 py-2">Wants house put in her name.</td>
          <td className="py-2">Security (fear)</td>
        </tr>
      </tbody>
    </table>
  );
}
