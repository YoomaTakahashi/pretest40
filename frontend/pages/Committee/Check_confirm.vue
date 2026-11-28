<template>
    <v-app class="bg-style">
        <v-container>
            <v-row justify="center" >
                <v-col cols="12" md="12">
                    <page-header title="ตรวจสอบผลและยืนยัน" subtitle="ตรวจสอบผลการประเมินและยืนยันการประเมิน" icon="mdi-draw" color="#007fff"></page-header>
                    <v-card class="mt-3" rounded="xl" elevation="3">
                        <v-table hover>
                            <thead>
                                <tr>
                                    <th class="text-center">ลำดับ</th>
                                    <th class="text-center">ชื่อ</th>
                                    <th class="text-center">นามสกุล</th>
                                    <th class="text-center">วันที่ออกเอกสาร</th>
                                    <th class="text-center">รอบการประเมิน</th>
                                    <th class="text-center">ตรวจสอบ</th>
                                    <th class="text-center">ยืนยันการประเมิน</th>
                                    <!-- <th class="text-center">จัดการ</th> -->
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="(items,index) in result" :key="items.id_eva">
                                    <td class="text-center">{{ index+1 }}</td>
                                    <td class="text-center">{{ items.fname  }}</td>
                                    <td class="text-center">{{ items.lname  }}</td>
                                    <td class="text-center">{{ formatDate(items.day_eva) }}</td>
                                    <td class="text-center">รอบที่ : {{ items.round_sys }} ปี {{ items.year_sys }}</td>
                                    <td class="text-center">
                                        <v-btn variant="outlined" @click="check(items.id_eva)" size="small" color="info" prepend-icon="mdi-eye">ตรวจสอบ</v-btn>
                                    </td>
                                    <td class="text-center">
                                        <v-btn v-if="!result.signature" variant="outlined" @click="go(items.id_eva)" size="small" color="info" prepend-icon="mdi-pen">ยืนยันผล</v-btn>
                                        <v-btn v-else variant="outlined" @click="go(items.id_eva)" size="small" color="green" prepend-icon="mdi-check">ยืนยันผลแล้ว</v-btn>
                                    </td>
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
import { api, commit, staff } from '~/API/base'
import PageHeader from '~/components/PageHeader.vue'




const token = import.meta.client ? localStorage.getItem('token'):null



const fetch = async()=>{
    try {
        const res = await axios.get(`${commit}/check`,{headers:{Authorization:`Bearer ${token}`}})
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

const check = (id_eva:number) =>{
    navigateTo({path:`/Committee/Score_commit/${id_eva}`})
}

const go = (id_eva:number) =>{
    navigateTo({path:`/Committee/Signature/${id_eva}`})
}



onMounted(fetch)
</script>

<style scoped>

</style>