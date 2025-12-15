<template>
    <div class="row-1">
    <div>
        <input type="text" class="search-article" placeholder="Search article"></div>
        <div>Hi, Zul</div>
    </div>
    <div class="row-2">
        <div>Total Articles <br><span class="counter">100</span></div>
        <div>Recent AI Search <br><span class="counter">14</span></div>
        <div>Active Users <br><span class="counter">5</span></div>
    </div>
    <div class="row-2">
        <div>Recent Articles <br>List of articles here..</div>
    </div>
</template>

<script>
    export default {
        
    }
</script>

<style scoped>
.row-1{
  display: flex;
  justify-content: space-between;
}

.row-2{
  margin-top: 28px;
  display: flex;
  gap: 20px;
}

.row-2 div{
  width: 100%;
  padding-top: 14px;
  padding-bottom: 14px;
  padding-left: 20px;
  border-radius: 5px;
  background-color: #ffffff;
  border: 1px solid rgba(172, 172, 172, 0.445);
  box-shadow: 0px 0px 1px 2px rgba(230, 230, 230, 0.432);
}

.counter{
  font-size: 2rem;
  font-weight: bold;
}

.search-article{
  width: 350px;
  border: 1px solid rgba(172, 172, 172, 0.445);
  box-shadow: 0px 0px 1px 2px rgba(230, 230, 230, 0.432);
  padding: 7px;
  padding-left: 40px;
  box-sizing: border-box;
  border-radius: 5px;
  background-position: 10px 10px;
  background-repeat: no-repeat;
  background-image: url('../assets/images/searchicon.png');
  background-color: #ffffff;
  background-size: 18px;
  background-repeat: no-repeat;
}
</style>