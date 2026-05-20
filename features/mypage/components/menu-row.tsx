import { Pressable, Text, View } from "react-native";
import { MenuChevronIcon } from "./menu-chevron-icon";

type MenuRowProps = {
  label: string;
  value?: string;
  onPress?: () => void;
  danger?: boolean;
};

export function MenuRow({ label, value, onPress, danger }: MenuRowProps) {
  return (
    <Pressable
      className="flex-row items-center justify-between px-4"
      style={{ height: 52 }}
      onPress={onPress}
    >
      <Text
        className={`typo-body-1-normal-medium ${
          danger ? "text-status-negative-normal" : "text-label-normal"
        }`}
        style={{ letterSpacing: -0.16 }}
      >
        {label}
      </Text>
      <View className="flex-row items-center gap-1">
        {value && (
          <Text className="typo-body-1-normal-regular text-label-alternative">
            {value}
          </Text>
        )}
        {onPress && <MenuChevronIcon color={danger ? "#ff5249" : "#73798C"} />}
      </View>
    </Pressable>
  );
}
