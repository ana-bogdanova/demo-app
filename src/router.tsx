import type { RouteObject } from 'react-router-dom';
import { createBrowserRouter } from 'react-router-dom';
import App from './App';
import { HomeDashboard } from './screens/HomeDashboard';
import { EventsList } from './screens/EventsList';
import { EventDetail } from './screens/EventDetail';
import { CurtailmentFlow } from './screens/CurtailmentFlow';
import { BehaviouralEventFlow } from './screens/BehaviouralEventFlow';
import { Incentives } from './screens/Incentives';
import { NotificationsInbox } from './screens/NotificationsInbox';
import { NotificationDetail } from './screens/NotificationDetail';
import { Menu } from './screens/Menu';
import { Settings } from './screens/Settings';
import { FAQ } from './screens/FAQ';
import { Support } from './screens/Support';
import { Feedback } from './screens/Feedback';

// App is the layout route: it wraps every screen in PhoneFrame + AppState +
// BottomTabBar. Screens render themselves through <Outlet /> inside App.
// Exported as a bare `routes` array so tests can build a MemoryRouter around
// the same tree without duplicating it.
//
// Phase 2 adds two nested routes under /events/:id: `/curtailment` for the
// manual-action arc (RFP §Curtailment) and `/behavioural` for the confirm/
// decline arc (RFP §Notifications Manual participation workflows).
export const routes: RouteObject[] = [
  {
    element: <App />,
    children: [
      { path: '/', element: <HomeDashboard /> },
      { path: '/events', element: <EventsList /> },
      { path: '/events/:id', element: <EventDetail /> },
      { path: '/events/:id/curtailment', element: <CurtailmentFlow /> },
      { path: '/events/:id/behavioural', element: <BehaviouralEventFlow /> },
      { path: '/incentives', element: <Incentives /> },
      { path: '/notifications', element: <NotificationsInbox /> },
      { path: '/notifications/:id', element: <NotificationDetail /> },
      { path: '/menu', element: <Menu /> },
      { path: '/menu/settings', element: <Settings /> },
      { path: '/menu/faq', element: <FAQ /> },
      { path: '/menu/support', element: <Support /> },
      { path: '/menu/feedback', element: <Feedback /> },
    ],
  },
];

export const router = createBrowserRouter(routes);
