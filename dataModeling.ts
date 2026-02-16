// Create a list of team members
//
// each team member has:
// - name
// - job position
// - role (editor, admin, no rights)
// - pets (each pet has name and type)

type TeamMember = {
  id: number;
  name: string;
  jobPosition: string;
  role: string;
  // This would prevent using incorrect roles
  // role: (typeof roles)[keyof typeof roles];
  pets: {
    name: string;
    type: string;
  }[];
};

const roles = {
  admin: 'admin',
  editor: 'editor',
  noRights: 'noRights',
};

// array of objects
const teamMembers: TeamMember[] = [
  // object
  {
    id: 1, // number (or string for uuid eg. 0762283a-0896-4a20-9d92-b86eb1708243)
    name: 'Vassili', // string
    jobPosition: 'Developer', // string
    role: roles.admin, // string
    // array of objects
    pets: [
      {
        name: 'Ronald', // string
        type: 'Cat', // string
      },
    ],
  },
  {
    id: 2, // number (or string for uuid eg. 0762283a-0896-4a20-9d92-b86eb1708243)
    name: 'Vassili', // string
    jobPosition: 'Marketer', // string
    role: roles.editor, // string
    // array of objects
    pets: [
      {
        name: 'Ronald', // string
        type: 'Cat', // string
      },
    ],
  },
];

console.log(
  teamMembers.find((teamMember) => teamMember.role === 'administrator'),
);

console.log(typeof teamMembers[1].role);
console.log(typeof teamMembers[1]);
console.log('teamMembers is an array?', Array.isArray(teamMembers));
console.log('teamMembers[1] is an array?', Array.isArray(teamMembers[1]));
