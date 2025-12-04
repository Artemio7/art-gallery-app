import {
  DateTimePicker,
  type DateTimePickerProps,
} from '@mui/x-date-pickers/DateTimePicker';

interface CustomDatePickerProps extends DateTimePickerProps {
  hasError?: boolean;
}

export const CustomDatePicker = ({
  label,
  onChange,
  minDate,
  value,
  hasError,
}: CustomDatePickerProps) => {
  return (
    <DateTimePicker
      ampm
      label={label}
      sx={{ minWidth: '100%' }}
      slotProps={{
        textField: {
          error: !!hasError,
          helperText: !!hasError && 'Fecha invalida',
        },
      }}
      value={value}
      onChange={onChange}
      minDateTime={minDate}
    />
  );
};
