<template>
    <v-app class="bg-style">
        <v-container>
            <v-row justify="center" align="center">
                <v-col cols="12" md="12">
                    <page-header title="คู่มือการประเมิน" subtitle="เอกสารประกอบการประเมิน" icon="mdi-file-pdf-box" color="#007fff"></page-header>
                    <v-card class="mt-3" rounded="xl" elevation="3">
                        <v-table hover>
                            <thead>
                                <tr>
                                    <th class="text-center">ลำดับ</th>
                                    <th class="text-center">ชื่อเอกสาร</th>
                                    <th class="text-center">วันที่ออกเอกสาร</th>
                                    <th class="text-center">เอกสาร</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="(items,index) in result" :key="items.id_doc">
                                    <td class="text-center">{{ index+1 }}</td>
                                    <td class="text-center">{{ items.name_doc }}</td>
                                    <td class="text-center">{{ formatDate(items.day_doc) }}</td>
                                    <td class="text-center"><v-btn class="ma-2" icon="mdi-eye" @click="view(items.file)" size="small" color="info" variant="tonal"></v-btn></td>
                                </tr>
                                <tr>
                                    <td class="text-center text-body-medium text-medium-emphasis" colspan="12" v-if="result.length === 0">ไม่พบข้อมูล</td>
                                </tr>
                            </tbody>
                        </v-table>
                    </v-card>
                </v-col>
            </v-row>
        </v-container>
    </v-app>
</template>

<script setup lang="ts">
import axios from 'axios'
import { api, staff } from '~/API/base'
import PageHeader from '~/components/PageHeader.vue'


const token = import.meta.client ? localStorage.getItem('token'):null



const fetch = async()=>{
    try {
        const res = await axios.get(`${api}/docnoe/`,{headers:{Authorization:`Bearer ${token}`}})
        result.value = res.data
    } catch (error) {
        console.error("error get",error);
    }
}

const result = ref([])



const formatDate = (dateStr:string)=>{
    const date = new Date(dateStr)
    return date.toLocaleDateString('th-TH')
}

const view = (filename:string)=>{
    const url = new URL(`/uploads/document/${filename}`,api).href
    window.open(url,'_blank')
}



onMounted(fetch)
</script>

<style scoped>

</style>