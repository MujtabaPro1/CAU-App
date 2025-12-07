import React, { memo, useMemo } from 'react';
import { useTheme } from '../../hooks/useTheme';
import createStyles from './Button.style';
import { RFPercentage } from 'react-native-responsive-fontsize';
import { TouchableOpacity, View, Text, Image } from 'react-native';
import { Colors } from '@/theme/color';

export const _AppButton = (props: {
  isLoading: boolean;
  title: string;
  onClick: any;
  iconStart?: any;
  iconEnd?: any;
  type?: any;
  style?: any;
  textStyle?: any;
  disabled?: boolean;
}) => {
  const styles = useMemo(() => createStyles(theme), [theme]);
  const { theme } = useTheme();

  return (
    <TouchableOpacity
      disabled={props.isLoading || props.disabled}
      style={[
        {
          backgroundColor:
           props.disabled ? Colors.iconColor : props.type === 'outline' ? 'white' : Colors.primary,
        },
        props.style,
        props.type === 'outline' ? styles.btnOutline : styles.btn,
      ]}
      onPress={() => {
        props.onClick();
      }}
      colorScheme="primary"
    >
      <View
        style={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
        }}
      >
        {props.isLoading ? (
          <>
            <Image
              style={{
                width: 20,
                height: 20,
              }}
              source={require('../../theme/assets/images/loader.gif')}
            />
          </>
        ) : (
          <>
            {props.iconStart}
            <Text
              style={[
                props.type === 'outline'
                  ? [styles.btnOutlineText, { fontSize: RFPercentage(2) }]
                  : [styles.btnText, { fontSize: RFPercentage(2) }],
                props.textStyle,
              ]}
            >
              &nbsp;{props.title}&nbsp;
            </Text>
            {props.iconEnd}
          </>
        )}
      </View>
    </TouchableOpacity>
  );
};

export const AppButton = memo(_AppButton);
