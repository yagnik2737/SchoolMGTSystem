export const navigation = [
  // --------------------------------Admin -------------------------------

  {
    text: 'DASHBOARD',
    icon: 'bx bxs-dashboard f-25',
    levelType: 'Admin',
    items: [
      {
        text: 'Admin',
        path: '/dashboard',
      },
      // {
      //   text: 'Student',
      //   path: '/student-dashboard',
      // },
      // {
      //   text: 'Teacher',
      //   path: '/teacher-dashboard',
      // },
    ],
  },

  {
    text: 'TEACHERS',
    path: '/Teacher',
    icon: 'fas fa-chalkboard-teacher',
    levelType: 'Admin',
  },
  {
    text: 'STUDENTS',
    path: '/Student',
    icon: 'fas fa-user-graduate',
    levelType: 'Admin',
  },
  // {
  //   text: 'TIME SHEET',
  //   path: '/time-sheet',
  //   icon: 'far fa-clock',
  //   levelType: 'Admin',
  // },
  {
    text: 'EXAM SCHEDULES',
    path: '/exam-schedual',
    icon: 'fas fa-scroll',
    levelType: 'Admin',
  },
  {
    text: 'MANAGE RESULTS',
    path: '/student-result',
    icon: 'fas fa-chart-bar',
    levelType: 'Admin',
  },
  // {
  //   text: 'TIME TABLE',
  //   path: '/New-time-table',
  //   icon: 'fas fa-calendar-alt',
  //   levelType: 'Admin',
  // },
  {
    text: 'MANAGE NOTICE',
    path: '/notice-board',
    icon: 'fas fa-clipboard',
    levelType: 'Admin',
  },
  {
    text: 'MANAGE HOLIDAYS',
    path: '/holiday',
    icon: 'fas fa-umbrella-beach',
    levelType: 'Admin',
  },

  {
    text: 'MANAGE FEES',
    path: '/admin-fees',
    icon: 'fas fa-rupee-sign',
    levelType: 'Admin',
  },
  // {
  //   text: 'FEES REQUESTS',
  //   path: '/fees-approval',
  //   icon: 'fa fa-registered',
  //   levelType: 'Admin',
  // },
  {
    text: 'GALLERY',
    path: '/gallary',
    icon: 'fas fa-images',
    levelType: 'Admin',
  },

  // {
  //   text: 'PEON & Cleaner',
  //   path: '/new-staff',
  //   icon: 'fas fa-people-carry',
  //   levelType: 'Admin',
  // },
  // {
  //   text: 'STUDY MATERIAL',
  //   path: '/material',
  //   icon: 'fa fa-list',
  //   levelType: 'Admin',
  // },
  // {
  //   text: 'SETTINGS',
  //   icon: 'fa fa-cog',
  //   levelType: 'Admin',
  //   items: [
  //     {
  //       text: 'Subject',
  //       path: '/Subjects',
  //     },
  //     {
  //       text: 'Fees Amount List',
  //       path: '/fees-amount-list',
  //     },
  //     {
  //       text: 'Admins',
  //       path: '/Users',
  //     },
  //     // {
  //     //   text: 'Lookups',
  //     //   path: '/lookup',
  //     // },
  //   ],
  // },

  // -------------------------------Clerk-------------------------------------------

  {
    text: 'DASHBOARD',
    icon: 'fas fa-stream',
    levelType: 'Clerk',
    items: [
      {
        text: 'Clerk',
        path: '/dashboard',
      },
      // {
      //   text: 'Teacher',
      //   path: '/teacher-dashboard',
      // },
    ],
  },
  {
    text: 'PROFILE',
    path: '/Clerk-profile',
    icon: 'fas fa-address-card',
    levelType: 'Clerk',
  },
  {
    text: 'TEACHER',
    path: '/Teacher',
    icon: 'fas fa-chalkboard-teacher',
    levelType: 'Clerk',
  },
  {
    text: 'STUDENT',
    path: '/Student',
    icon: 'fas fa-user-graduate',
    levelType: 'Clerk',
  },
  {
    text: 'FEES REQUESTS',
    path: '/fees-approval',
    icon: 'fa fa-registered',
    levelType: 'Clerk',
  },

  // {
  //   text: 'TIME SHEET',
  //   path: '/time-table',
  //   icon: 'fa fa-calendar-check',
  //   levelType: 'Clerk',
  // },
  {
    text: 'RESULT',
    path: '/student-result',
    icon: 'fas fa-chart-bar',
    levelType: 'Clerk',
  },
  // {
  //   text: 'TIME TABLE',
  //   path: '/time-table',
  //   icon: 'fas fa-calendar-alt',
  //   levelType: 'Clerk',
  // },
  {
    text: 'NOTICE BOARD',
    path: '/notice-board',
    icon: 'fas fa-clipboard',
    levelType: 'Clerk',
  },
  {
    text: 'GALLARY',
    path: '/gallary',
    icon: 'fas fa-images',
    levelType: 'Clerk',
  },
  {
    text: 'HOLIDAY',
    path: '/holiday',
    icon: 'fas fa-umbrella-beach',
    levelType: 'Clerk',
  },
  // {
  //   text: 'PEON & Cleaner',
  //   path: '/new-staff',
  //   icon: 'fas fa-people-carry',
  //   levelType: 'Clerk',
  // },
  // {
  //   text: 'STUDY MATERIAL',
  //   path: '/material',
  //   icon: 'fa fa-list',
  //   levelType: 'Clerk',
  // },

  // -------------------------------TECHER-------------------------------------------
  {
    text: 'DASHBOARD',
    icon: 'bx bxs-dashboard f-25',
    levelType: 'Teacher',
    items: [
      {
        text: 'Teacher',
        path: '/dashboard',
      },
    ],
  },
  {
    text: 'PROFILE',
    path: '/teacher-profile',
    icon: 'fas fa-address-card',
    levelType: 'Teacher',
  },
  {
    text: 'STUDENT',
    path: '/Student',
    icon: 'fas fa-user-graduate',
    levelType: 'Teacher',
  },
  // {
  //   text: 'TIME SHEET',
  //   path: '/new-time-sheet',
  //   icon: 'fa fa-calendar-check',
  //   levelType: 'Teacher',
  // },
  {
    text: 'RESULT',
    path: '/student-result',
    icon: 'fas fa-chart-bar',
    levelType: 'Teacher',
  },
  {
    text: 'TIME TABLE',
    path: '/new-time-table',
    icon: 'fas fa-calendar-alt',
    levelType: 'Teacher',
  },
  {
    text: 'GALLARY',
    path: '/gallary',
    icon: 'fas fa-images',
    levelType: 'Teacher',
  },

  // {
  //   text: 'STUDY MATERIAL',
  //   path: '/material',
  //   icon: 'fa fa-list',
  //   levelType: 'Teacher',
  // },
  // ------------------------------STUDENT----------------------------------
  {
    text: 'DASHBOARD',
    path: '/dashboard',
    levelType: 'Student',
    icon: 'bx bxs-dashboard f-25',
  },
  {
    text: 'STUDENT PROFILE',
    path: '/student-profile',
    icon: 'fas fa-address-card',
    levelType: 'Student',
  },
  {
    text: 'TIME TABLE',
    path: 'time-table',
    icon: 'fas fa-clock',
    levelType: 'Student',
  },
  {
    text: 'RESULT',
    path: '/exam-result',
    icon: 'fas fa-chart-bar',
    levelType: 'Student',
  },
  {
    text: 'PAY FEES',
    path: '/fees',
    icon: 'fas fa-rupee-sign',
    levelType: 'Student',
  },
  {
    text: 'GALLERY',
    path: '/gallary',
    icon: 'fas fa-images',
    levelType: 'Student',
  },
  // {
  //   text: 'STUDY MATERIAL',
  //   path: '/material',
  //   icon: 'fa fa-list',
  //   levelType: 'Student',
  // },
];
