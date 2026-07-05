import { ParamListBase } from "@react-navigation/native"
import { createBottomSheetNavigator, BottomSheetNavigationOptions, BottomSheetNavigationState, BottomSheetNavigationEventMap } from "@th3rdwave/react-navigation-bottom-sheet"
import { withLayoutContext } from "expo-router"

const { Navigator } = createBottomSheetNavigator()

export const BottomSheetNav = withLayoutContext<
	BottomSheetNavigationOptions,
	typeof Navigator,
	BottomSheetNavigationState<ParamListBase>,
	BottomSheetNavigationEventMap
>(Navigator)
