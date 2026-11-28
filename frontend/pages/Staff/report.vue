<template>
    <v-app>
        <v-container>
            <v-row justify="center">
                <v-col cols="12" md="12">
                    <page-header title="รายงานการประเมิน" subtitle="ออกเอกสารรายงานการประเมิน" icon="mdi-file-document"></page-header>
                    <v-row justify="center">
                        <v-col cols="12" md="6" v-for="r in list" :key="r.title">
                            <v-card rounded="xl" elevation="3" :to="r.link">
                                <v-list bg-color="transparent" class="pa-6">
                                    <v-list-item :title="r.title" :subtitle="r.detail" :prepend-icon="r.icon" class="px-0"></v-list-item>
                                </v-list>
                            </v-card>
                        </v-col>
                    </v-row>
                </v-col>
            </v-row>
        </v-container>
    </v-app>
</template>

<script setup lang="ts">

const list = [
    {title:'รายงานผู้รับการประเมิน',detail:'ออกเอกสารรายงานรายชื่อผู้รับการประเมิน',icon:'mdi-account-school',link:'/Staff/re_eva'},
    {title:'รายงานกรรมการประเมิน',detail:'ออกเอกสารรายงานรายชื่อกรรมการประเมิน',icon:'mdi-account-star',link:'/Staff/re_commit'},
]

</script>

<style scoped>

</style>