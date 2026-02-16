const roles = {
  admin: 'admin',
  editor: 'editor',
  noRights: 'noRights',
};

const teamMembers = [
  {
    id: 1,
    name: 'Vassili',
    jobPosition: 'Developer',
    role: roles.admin,
    pets: [
      {
        name: 'Ronald',
        type: 'Cat',
      },
    ],
  },
  {
    id: 2,
    name: 'Vassili',
    jobPosition: 'Marketer',
    role: roles.editor,
    pets: [
      {
        name: 'Ronald',
        type: 'Cat',
      },
    ],
  },
];

console.log(teamMembers.map((teamMember) => teamMember.name));

// Add a team member (mutation version)
teamMembers.push({
  id: 3,
  name: 'Eddy',
  jobPosition: 'CEO',
  role: roles.admin,
  pets: [
    {
      name: 'Xander',
      type: 'Parrot',
    },
  ],
});

console.log(teamMembers.map((teamMember) => teamMember.name));

// Add a team member (immutable version)
const newTeamMembers = [
  ...teamMembers,
  {
    id: 4,
    name: 'Dennis',
    jobPosition: 'Sales',
    roles: roles.noRights,
    pets: [],
  },
];

console.log(
  'teamMembers after adding Dennis immutably',
  teamMembers.map((teamMember) => teamMember.name),
);

console.log(
  'newTeamMembers after adding Dennis immutably',
  newTeamMembers.map((teamMember) => teamMember.name),
);

// Updating a team member (mutation version)
const teamMemberVassili2 = teamMembers.find((teamMember) => {
  return teamMember.id === 2;
});

teamMemberVassili2.name = 'Vasileios';

console.log(teamMemberVassili2);

// Weird thing about mutation:
// The object inside of newTeamMembers is also updated
// to name: 'Vasileios'
console.log(
  newTeamMembers.find((teamMember) => {
    return teamMember.id === 2;
  }),
);

// Updating a team member (immutable version)
const newTeamMembers2 = teamMembers.map((teamMember) => {
  // Early return
  if (teamMember.id !== 3) {
    return teamMember; // return unmodified team member
  }

  // If we have gone past the `return`, then id === 3
  return {
    ...teamMember, // Spread: all of the properties
    jobPosition: 'CEO and Investor', // Override jobPosition
  };
});

console.log(newTeamMembers2[2]);
console.log(teamMembers[2]);
