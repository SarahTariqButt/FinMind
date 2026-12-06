
import React from 'react';
import { Screen, Card, Item } from './ScreenKit';

export default function NotificationsScreen({ go }) {
  return (
    <Screen title="Notifications" go={go}>
      <Card>

        <Item
          name="bell"
          title="Budget reminder"
          subtitle="Bills budget exceeded"
          onPress={() => go('budgets')}
        />

        <Item
          name="savings"
          title="Savings update"
          subtitle="New Laptop goal is 35% complete"
          onPress={() => go('savings')}
        />

      </Card>
    </Screen>
  );
}
