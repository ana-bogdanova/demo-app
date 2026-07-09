import {
  Cog6ToothIcon,
  QuestionMarkCircleIcon,
  LifebuoyIcon,
  ChatBubbleLeftEllipsisIcon,
} from '@heroicons/react/24/outline';
import { Screen } from '../components/Screen';
import { ListRow } from '../components/ListRow';
import { strings } from '../strings';

// Menu is the "everything the RFP wants but isn't a daily tab" screen
// (DESIGN §2). Uses ListRow (signature pattern #3) so it looks like the real
// Toronto Hydro app menu screens (Account, Contact us, etc.).
export function Menu() {
  return (
    <Screen title={strings.screens.menu} showBack>
      <div className="mt-4 bg-surface">
        <ListRow
          to="/menu/settings"
          icon={Cog6ToothIcon}
          label={strings.menu.settings}
        />
        <ListRow
          to="/menu/faq"
          icon={QuestionMarkCircleIcon}
          label={strings.menu.faq}
        />
        <ListRow
          to="/menu/support"
          icon={LifebuoyIcon}
          label={strings.menu.support}
        />
        <ListRow
          to="/menu/feedback"
          icon={ChatBubbleLeftEllipsisIcon}
          label={strings.menu.feedback}
          noDivider
        />
      </div>
    </Screen>
  );
}
