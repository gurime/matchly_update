import { NavMenuItem } from "../utils/Types";


export const navMenuItems: NavMenuItem[] = [


{
id: "discover",
label: "Discover",
sections: [
{
id: "trending",
label: "Trending",
links: [
{ label: "Popular", href: "/discover/popular" },
{ label: "New Members", href: "/discover/new" },
{ label: "Online Now", href: "/discover/online" },
{ label: "Recently Active", href: "/discover/active" },
],
},
{
id: "matches",
label: "Find Matches",
links: [
{ label: "For You", href: "/discover/for-you" },
{ label: "Nearby", href: "/discover/nearby" },
{ label: "Recently Joined", href: "/discover/recently-joined" },
{ label: "Advanced Search", href: "/discover/search" },
],
},
],
},

{
id: "community",
label: "Community",
sections: [
{
id: "groups",
label: "Dating Groups",
links: [
{ label: "Explore Groups", href: "/community/groups" },
{ label: "My Groups", href: "/community/groups/my-groups" },
{ label: "Create a Group", href: "/community/groups/create" },
],
},
{
id: "categories",
label: "Communities",
links: [
{ label: "Heterosexual Dating", href: "/community/heterosexual" },
{ label: "Bisexual Dating", href: "/community/bisexual" },
{ label: "Lesbian Dating", href: "/community/lesbian" },
{ label: "Gay Dating", href: "/community/gay" },
{ label: "Trans Dating", href: "/community/trans" },
{ label: "Queer Community", href: "/community/queer" },
{ label: "More Communities", href: "/community/explore" },
],
},
{
id: "activities",
label: "Social Activities",
links: [
{ label: "Events", href: "/community/events" },
{ label: "Discussions", href: "/community/discussions" },
{ label: "Meetups", href: "/community/meetups" },
],
},
],
},

{
id: "guided-dating",
label: "Guided Dating",
sections: [
{
id: "journey",
label: "My Dating Journey",
links: [
{ label: "My Journey", href: "/journey" },
{ label: "My Progress", href: "/journey/progress" },
{ label: "Milestones", href: "/journey/milestones" },
],
},
{
id: "coaching",
label: "Dating Coaches",
links: [
{ label: "Find a Coach", href: "/coaches" },
{ label: "My Coach", href: "/coaches/my-coach" },
{ label: "Coaching Sessions", href: "/coaches/sessions" },
],
},
{
id: "relationship",
label: "Relationship Guidance",
links: [
{ label: "Couple Space", href: "/journey/couple" },
{ label: "Relationship Goals", href: "/journey/goals" },
{ label: "Learning Resources", href: "/journey/resources" },
],
},
],
},

{
id: "messages",
label: "Messages",
sections: [
{
id: "conversations",
label: "Conversations",
links: [
{ label: "Inbox", href: "/messages/inbox" },
{ label: "Sent", href: "/messages/sent" },
{ label: "Archived", href: "/messages/archived" },
],
},
{
id: "requests",
label: "Message Requests",
links: [
{ label: "Requests", href: "/messages/requests" },
],
},
],
},

{
id: "profile",
label: "Profile",
sections: [
{
id: "my-profile",
label: "My Profile",
links: [
{ label: "View Profile", href: "/profile/me" },
{ label: "Edit Profile", href: "/profile/edit" },
{ label: "Photos", href: "/profile/photos" },
],
},
{
id: "settings",
label: "Settings",
links: [
{ label: "Account", href: "/profile/settings/account" },
{ label: "Privacy", href: "/profile/settings/privacy" },
{ label: "Notifications", href: "/profile/settings/notifications" },
{ label: "Blocked Users", href: "/profile/settings/blocked" },
],
},
],
},
];

