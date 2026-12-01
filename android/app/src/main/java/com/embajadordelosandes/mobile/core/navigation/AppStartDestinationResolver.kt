package com.embajadordelosandes.mobile.core.navigation

import com.embajadordelosandes.mobile.core.session.AppSessionState

fun startRouteForSessionState(sessionState: AppSessionState): String? {
    return when (sessionState) {
        AppSessionState.Loading -> null
        AppSessionState.Unauthenticated -> AppRoute.Login.path
        is AppSessionState.Authenticated -> AppRoute.Home.path
    }
}
