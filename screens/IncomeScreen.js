import React, { useState } from 'react';
import { Modal, Pressable, StyleSheet, View } from 'react-native';
import Svg, { Path, Rect } from 'react-native-svg';
import { Screen, Card, Amount, Field, Small, Button, T, C } from './ScreenKit';

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

function toISO(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

function fromISO(value) {
  const [year, month, day] = value.split('-').map(Number);
  return new Date(year, month - 1, day);
}

function displayDate(value) {
  const [year, month, day] = value.split('-');
  return `${month}/${day}/${year}`;
}

function periodDays(start, end) {
  const [sy, sm, sd] = start.split('-').map(Number);
  const [ey, em, ed] = end.split('-').map(Number);
  return (Date.UTC(ey, em - 1, ed) - Date.UTC(sy, sm - 1, sd)) / 86400000 + 1;
}

function CalendarIcon() {
  return (
    <Svg width={18} height={18} viewBox="0 0 24 24" fill="none"
      stroke={C.muted} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
      <Rect x="3" y="5" width="18" height="16" rx="2" />
      <Path d="M7 3v4 M17 3v4 M3 10h18" />
    </Svg>
  );
}

function DatePicker({ value, onSelect, onClose }) {
  const selected = fromISO(value);
  const [shown, setShown] = useState(
    new Date(selected.getFullYear(), selected.getMonth(), 1)
  );
  const year = shown.getFullYear();
  const month = shown.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const length = new Date(year, month + 1, 0).getDate();
  const cells = [
    ...Array(firstDay).fill(null),
    ...Array.from({ length }, (_, i) => i + 1)
  ];

  return (
    <Modal visible transparent animationType="fade" onRequestClose={onClose}>
      <Pressable style={styles.overlay} onPress={onClose}>
        <Pressable style={styles.calendar} onPress={() => {}}>
          <View style={styles.calendarHeader}>
            <Pressable accessibilityLabel="Previous month" style={styles.calendarArrow}
              onPress={() => setShown(new Date(year, month - 1, 1))}>
              <T style={styles.arrowText}>‹</T>
            </Pressable>
            <T bold style={styles.calendarMonth}>{MONTHS[month]} {year}</T>
            <Pressable accessibilityLabel="Next month" style={styles.calendarArrow}
              onPress={() => setShown(new Date(year, month + 1, 1))}>
              <T style={styles.arrowText}>›</T>
            </Pressable>
          </View>

          <View style={styles.calendarGrid}>
            {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, i) => (
              <Small key={`weekday-${i}`} style={styles.weekday}>{day}</Small>
            ))}

            {cells.map((day, i) => {
              const date = day ? toISO(new Date(year, month, day)) : null;

              return (
                <Pressable
                  key={i}
                  disabled={!day}
                  style={[
                    styles.calendarDay,
                    date === value && styles.selectedDay
                  ]}
                  onPress={() => {
                    onSelect(date);
                    onClose();
                  }}
                >
                  <T style={styles.calendarDayText}>{day || ''}</T>
                </Pressable>
              );
            })}
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

function DateField({ label, value, onPress, readOnly }) {
  return (
    <View style={styles.dateColumn}>
      <T style={styles.dateLabel}>{label}</T>

      <Pressable
        accessibilityRole={readOnly ? undefined : 'button'}
        accessibilityLabel={`Choose ${label.toLowerCase()}`}
        disabled={readOnly}
        onPress={onPress}
        style={styles.dateInput}
      >
        <T numberOfLines={1} style={styles.dateValue}>
          {displayDate(value)}
        </T>
        {!readOnly && <CalendarIcon />}
      </Pressable>
    </View>
  );
}

export default function IncomeScreen({
  go, page, income, rawIncome, saveIncome, periodStart, periodEnd
}) {
  const setup = page === 'incomeSetup';
  const view = page === 'incomeView';
  const today = new Date();
  const monthLabel = `${MONTHS[today.getMonth()]} ${today.getFullYear()}`;

  const [amount, setAmount] = useState(setup ? '' : String(rawIncome ?? ''));
  const [startDate, setStartDate] = useState(
    periodStart || toISO(new Date(today.getFullYear(), today.getMonth(), 1))
  );
  const [endDate, setEndDate] = useState(
    periodEnd || toISO(new Date(today.getFullYear(), today.getMonth() + 1, 0))
  );
  const [openCalendar, setOpenCalendar] = useState(null);

  const days = periodDays(startDate, endDate);
  const validAmount =
    amount.trim() !== '' && /^\d+(\.\d{1,2})?$/.test(amount);
  const validPeriod = days > 0;

  const displayedIncome =
    !view && amount.trim() !== '' && Number.isFinite(Number(amount))
      ? Number(amount).toLocaleString('en-PK', {
          maximumFractionDigits: 2
        })
      : income;

  return (
    <>
      <Screen
        title={
          setup
            ? 'Add Monthly Income'
            : view
              ? 'Monthly Income'
              : 'Edit Monthly Income'
        }
        go={go}
      >
        <Card balance style={styles.balanceCard}>
          <Amount label="Monthly Income" value={displayedIncome} />
        </Card>

        <Card style={styles.incomeCard}>
          <Field label="Month" initial={monthLabel} readOnly />
          {!view && (
            <Field
              label="Enter Monthly Income"
              placeholder="Enter amount in PKR"
              type="number"
              value={amount}
              onChangeText={setAmount}
            />
          )}
        </Card>

        <Card style={styles.periodCard}>
          <View style={styles.periodHeading}>
            <T bold style={styles.periodTitle}>
              Budget & Expense Period
            </T>
            <T green bold style={styles.dayCount}>
              {validPeriod
                ? `${days} ${days === 1 ? 'day' : 'days'}`
                : 'Check dates'}
            </T>
          </View>

          <View style={styles.dates}>
            <DateField
              label="Start Date"
              value={startDate}
              readOnly={view}
              onPress={() => setOpenCalendar('start')}
            />
            <DateField
              label="End Date"
              value={endDate}
              readOnly={view}
              onPress={() => setOpenCalendar('end')}
            />
          </View>

          {!validPeriod && (
            <Small style={styles.error}>
              End date must be on or after start date.
            </Small>
          )}

          <Small style={styles.helper}>
            Choose the dates covered by this month's budget and expenses.
          </Small>
        </Card>

        <Button
          disabled={!view && (!validAmount || !validPeriod)}
          onPress={() =>
            view
              ? go('incomeEdit')
              : saveIncome(amount, { startDate, endDate })
          }
        >
          {setup
            ? 'Get Started'
            : view
              ? 'Edit Monthly Income'
              : 'Save Changes'}
        </Button>
      </Screen>

      {openCalendar && (
        <DatePicker
          key={openCalendar}
          value={openCalendar === 'start' ? startDate : endDate}
          onSelect={date =>
            openCalendar === 'start'
              ? setStartDate(date)
              : setEndDate(date)
          }
          onClose={() => setOpenCalendar(null)}
        />
      )}
    </>
  );
}

const styles = StyleSheet.create({
  balanceCard: {
    paddingVertical: 22
  },
  incomeCard: {
    padding: 19,
    gap: 22
  },
  periodCard: {
    padding: 19,
    gap: 0
  },
  periodHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    marginBottom: 22
  },
  periodTitle: {
    fontSize: 15,
    flex: 1,
    minWidth: 0
  },
  dayCount: {
    fontSize: 13,
    flexShrink: 0
  },
  dates: {
    flexDirection: 'row',
    gap: 12
  },
  dateColumn: {
    flex: 1,
    minWidth: 0,
    gap: 9
  },
  dateLabel: {
    fontWeight: '600',
    fontSize: 13
  },
  dateInput: {
    minHeight: 50,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 4,
    paddingHorizontal: 10,
    backgroundColor: C.input,
    borderWidth: 1,
    borderColor: '#34373d',
    borderRadius: 12
  },
  dateValue: {
    fontSize: 13,
    flex: 1,
    minWidth: 0
  },
  helper: {
    lineHeight: 20,
    marginTop: 22
  },
  error: {
    color: C.red,
    marginTop: 12
  },
  overlay: {
    flex: 1,
    justifyContent: 'center',
    padding: 22,
    backgroundColor: '#000000AA'
  },
  calendar: {
    backgroundColor: C.card,
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 20,
    padding: 18
  },
  calendarHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 17
  },
  calendarArrow: {
    width: 38,
    height: 38,
    alignItems: 'center',
    justifyContent: 'center'
  },
  arrowText: {
    fontSize: 27
  },
  calendarMonth: {
    fontSize: 16
  },
  calendarGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap'
  },
  weekday: {
    width: '14.2857%',
    textAlign: 'center',
    marginBottom: 9
  },
  calendarDay: {
    width: '14.2857%',
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 20
  },
  selectedDay: {
    backgroundColor: C.dark
  },
  calendarDayText: {
    fontSize: 14
  }
});