package com.embajadordelosandes.mobile.features.home.data

import com.embajadordelosandes.mobile.core.network.ApiResult

interface HomeRepository {
    suspend fun loadHome(): ApiResult<HomeSummary>
}
