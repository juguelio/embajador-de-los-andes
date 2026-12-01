package com.embajadordelosandes.mobile.features.auth.data

import com.embajadordelosandes.mobile.core.network.ApiResult
import com.embajadordelosandes.mobile.core.session.MobileRole
import com.embajadordelosandes.mobile.core.session.MobileSession

interface AuthRepository {
    suspend fun login(email: String, password: String): ApiResult<MobileSession>
    suspend fun restore(): ApiResult<MobileSession>
    suspend fun logout()
    suspend fun switchRole(role: MobileRole): ApiResult<MobileSession>
}
