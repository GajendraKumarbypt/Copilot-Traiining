/*
 Diff of Changes
src/components/UserProfile.js
- const fullName = `${user.firstName} ${user.lastName}`;
- const formattedJoinDate = new Date(user.joinDate).toLocaleDateString();
+ import { formatFullName, formatDate } from '../utils/helpers';
+ const fullName = formatFullName(user.firstName, user.lastName);
+ const formattedJoinDate = formatDate(user.joinDate);
*/

import React from "react";

function UserProfile({ user }) {
  const fullName = `${user.firstName} ${user.lastName}`;
  const formattedJoinDate = new Date(user.joinDate).toLocaleDateString();

  return (
    <div>
      <h1>{fullName}</h1>
      <p>Joined on: {formattedJoinDate}</p>
    </div>
  );
}

export default UserProfile;

// import React from "react";
// import { formatFullName, formatDate } from "../utils/helpers";

// function UserProfile({ user }) {
//   const fullName = formatFullName(user.firstName, user.lastName);
//   const formattedJoinDate = formatDate(user.joinDate);

//   return (
//     <div>
//       <h1>{fullName}</h1>
//       <p>Joined on: {formattedJoinDate}</p>
//     </div>
//   );
// }

// export default UserProfile;
