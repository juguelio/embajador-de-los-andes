package com.embajadordelosandes.mobile.features.professor.attendance

import androidx.compose.runtime.Composable
import androidx.lifecycle.ViewModel
import com.embajadordelosandes.mobile.core.ui.UiState
import com.embajadordelosandes.mobile.features.family.PlaceholderFeatureScreen
import com.embajadordelosandes.mobile.features.family.messageOr
import com.embajadordelosandes.mobile.features.professor.data.MobileProfessorRepository
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow

class ProfessorAttendanceViewModel(
    @Suppress("unused") private val repository: MobileProfessorRepository
) : ViewModel() {
    private val _uiState = MutableStateFlow<UiState<String>>(UiState.Empty)
    val uiState: StateFlow<UiState<String>> = _uiState

    fun load() {
        _uiState.value = UiState.Empty
    }
}

@Composable
fun ProfessorAttendanceScreen(state: UiState<String>, onRetry: () -> Unit) {
    PlaceholderFeatureScreen(
        title = "Asistencia",
        body = state.messageOr("Todavia no hay asistencia para mostrar en la app."),
        onRetry = onRetry
    )
}
