import WidgetsRoundedIcon from '@mui/icons-material/WidgetsRounded';
import PeopleOutlineRoundedIcon from '@mui/icons-material/PeopleOutlineRounded';
import AssuredWorkloadRoundedIcon from '@mui/icons-material/AssuredWorkloadRounded';
import ForumIcon from '@mui/icons-material/Forum';
import SubjectIcon from '@mui/icons-material/Subject';
import AutoStoriesIcon from '@mui/icons-material/AutoStories';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';

export const navItems = [
  {
    path: "/",
    name: "Dashboard",
    icon: <WidgetsRoundedIcon sx={{fontSize:24}}/>
  },
  {
    path: "/users",
    name: "Users",
    icon: <PeopleOutlineRoundedIcon sx={{fontSize:24}}/>
  },
  {
    path: "/subscriptions",
    name: "Subscriptions",
    icon: <AssuredWorkloadRoundedIcon sx={{fontSize:24}}/>
  },
  {
    path: "/prompts",
    name: "Prompts",
    icon: <ForumIcon sx={{fontSize:24}}/>
  },
  {
    path: "/subjects",
    name: "Chat Window Subjects",
    icon: <SubjectIcon sx={{fontSize:24}}/>
  },
  {
    name: "CMS",
    icon: <AutoStoriesIcon sx={{fontSize:24}}/>,
    children: [
      {
        path: "/cms/intro",
        name: "Intro",
      },
      {
        path: "/cms/faq",
        name: "FAQ",
      },
      {
        path: "/cms/help-support",
        name: "Help & Support",
      },
      {
        path: "/cms/privacy-policy",
        name: "Privacy Policy",
      },
      {
        path: "/cms/terms-of-use",
        name: "Terms of Use",
      },
    ]
  },
];