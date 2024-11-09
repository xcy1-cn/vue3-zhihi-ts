<script lang="ts" setup>
import { delEnterpriseAPI, getEnterpriseListAPI } from '@/apis/enterprise';
import type { Enterprise, EnterpriseListParams } from '@/types/enterprise';
import { ElMessage, ElMessageBox } from 'element-plus';
import { ref } from 'vue';
import { useRouter } from 'vue-router';

// 1. 获取企业列表
const exterpriseList = ref<Enterprise[]>([])
const total = ref(0)
const params = ref<EnterpriseListParams>({
  page: 1,
  pageSize: 5,
  name: '' // 增加字段name
})

const getExterpriseList = async () => {
  const res = await getEnterpriseListAPI(params.value)
  exterpriseList.value = res.data?.rows
  total.value = res.data?.total
}
getExterpriseList()


const pageChange = (page: number)=>{
  // 更改参数
  params.value.page = page
  // 重新获取数据渲染
  getExterpriseList()
}


const doSearch = () => {
  params.value.page = 1
  getExterpriseList()
}

const router = useRouter()
const editRent = (id: string) => {
  router.push({
    path: '/exterpriseAdd',
    query: {
      id
    }
  })
}

const delExterprise = (id: string) => {
  ElMessageBox.confirm('确认删除该企业吗?', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(async () => {
    await delEnterpriseAPI(id)
    getExterpriseList()
    ElMessage({
      type: 'success',
      message: '删除成功!'
    })
  })
}

const rentDialogVisible = ref(false)  // 是否显示添加合同弹框
// 打开
const addRent = ()=>{
  rentDialogVisible.value = true
}
// 关闭
const closeDialog = ()=>{
  rentDialogVisible.value = false
}
</script>

<template>
  <div class="building-container">
    <!-- 搜索区域 -->
    <div class="search-container">
      <div class="search-label">企业名称：</div>
      <el-input v-model="params.name" clearable placeholder="请输入企业名称" class="search-main" @clear="doSearch" />
      <el-button type="primary" @click="doSearch">查询</el-button>
    </div>
    <div class="create-container">
      <el-button type="primary" @click="$router.push('/exterpriseAdd')">添加企业</el-button>
    </div>
    <!-- 表格区域 -->
    <div class="table">
      <el-table style="width: 100%" :data="exterpriseList">
        <el-table-column align="center" type="index" label="序号" width="120" />
        <el-table-column align="center" label="企业名称" width="320" prop="name" />
        <el-table-column align="center" label="联系人" prop="contact" />
        <el-table-column align="center" label="联系电话" prop="contactNumber" />
        <el-table-column align="center" label="操作" width="350">
          <template #default="scope">
            <el-button size="small" type="text" @click="addRent()">添加合同</el-button>
            <el-button size="small" type="text">查看</el-button>
            <el-button size="small" type="text" @click="editRent(scope.row.id)">编辑</el-button>
            <el-button size="small" type="text" @click="delExterprise(scope.row.id)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>
    <div class="page-container" style="float: right;">
      <el-pagination layout="total, prev, pager, next" :total="total" :page-size="params.pageSize"
        @current-change="pageChange" />
    </div>
  </div>
  <el-dialog title="添加合同" v-model="rentDialogVisible" width="580px" @close="closeDialog">
    <!-- 表单区域 -->
    <div class="form-container" />
    <template #footer>
      <el-button size="small" @click="closeDialog">取 消</el-button>
      <el-button size="small" type="primary">确 定</el-button>
    </template>
  </el-dialog>
</template>

<style lang="scss" scoped>
.building-container {
  padding: 20px;
}

.search-container {
  display: flex;
  align-items: center;
  border-bottom: 1px solid rgb(237, 237, 237, .9);
  padding-bottom: 20px;

  .search-label {
    width: 100px;
  }

  .search-main {
    width: 220px;
    margin-right: 10px;
  }
}

.create-container {
  margin: 10px 0px;
}

.page-container {
  padding: 4px 0px;
  text-align: right;
}

.form-container {
  padding: 0px 80px;
}
</style>
