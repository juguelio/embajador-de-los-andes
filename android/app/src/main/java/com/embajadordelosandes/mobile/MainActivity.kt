package com.embajadordelosandes.mobile

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.remember
import androidx.lifecycle.ViewModel
import androidx.lifecycle.ViewModelProvider
import androidx.lifecycle.viewmodel.compose.viewModel
import com.embajadordelosandes.mobile.core.design.EmbajadorTheme
import com.embajadordelosandes.mobile.core.navigation.EmbajadorApp
import com.embajadordelosandes.mobile.core.session.AppSessionState
import com.embajadordelosandes.mobile.features.activities.ActivitiesViewModel
import com.embajadordelosandes.mobile.features.auth.AuthViewModel
import com.embajadordelosandes.mobile.features.home.HomeViewModel

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
        setContent {
            val embajadorApplication = application as EmbajadorApplication
            val sessionStates = remember {
                embajadorApplication.sessionStateObserver.states()
            }
            val sessionState by sessionStates.collectAsState(initial = AppSessionState.Loading)
            val authViewModel: AuthViewModel = viewModel(
                factory = AuthViewModelFactory(embajadorApplication.authRepository)
            )
            val homeViewModel: HomeViewModel = viewModel(
                factory = HomeViewModelFactory(embajadorApplication.homeRepository)
            )
            val activitiesViewModel: ActivitiesViewModel = viewModel(
                factory = ActivitiesViewModelFactory(embajadorApplication.activitiesRepository)
            )

            LaunchedEffect((sessionState as? AppSessionState.Authenticated)?.session?.token) {
                if (sessionState is AppSessionState.Authenticated) {
                    authViewModel.restore()
                }
            }

            EmbajadorTheme {
                EmbajadorApp(
                    sessionState = sessionState,
                    authViewModel = authViewModel,
                    homeViewModel = homeViewModel,
                    activitiesViewModel = activitiesViewModel,
                    familyRepository = embajadorApplication.familyRepository,
                    paymentsRepository = embajadorApplication.paymentsRepository,
                    newsRepository = embajadorApplication.newsRepository,
                    chatRepository = embajadorApplication.chatRepository,
                    notificationsRepository = embajadorApplication.notificationsRepository,
                    professorRepository = embajadorApplication.professorRepository
                )
            }
        }
    }
}

private class AuthViewModelFactory(
    private val repository: com.embajadordelosandes.mobile.features.auth.data.AuthRepository
) : ViewModelProvider.Factory {
    @Suppress("UNCHECKED_CAST")
    override fun <T : ViewModel> create(modelClass: Class<T>): T {
        return AuthViewModel(repository) as T
    }
}

private class HomeViewModelFactory(
    private val repository: com.embajadordelosandes.mobile.features.home.data.HomeRepository
) : ViewModelProvider.Factory {
    @Suppress("UNCHECKED_CAST")
    override fun <T : ViewModel> create(modelClass: Class<T>): T {
        return HomeViewModel(repository) as T
    }
}

private class ActivitiesViewModelFactory(
    private val repository: com.embajadordelosandes.mobile.features.activities.data.ActivitiesRepository
) : ViewModelProvider.Factory {
    @Suppress("UNCHECKED_CAST")
    override fun <T : ViewModel> create(modelClass: Class<T>): T {
        return ActivitiesViewModel(repository) as T
    }
}
