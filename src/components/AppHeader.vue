<template>
  <!-- Top Bar -->
  <div class="topbar-transparent dark topbar-padding">
    <div class="container">
      <div class="topbar-left-items">
        <ul class="toplist toppadding pull-left paddtop1">
          <li class="rightl">Customer Care</li>
          <li>(888) 123-4567</li>
        </ul>
      </div>
      
      <div class="topbar-right-items pull-right">
        <ul class="toplist toppadding">
          <li><a href="#">Login</a></li>
          <li><a href="#">Register</a></li>
        </ul>
      </div>
    </div>
  </div>
  <div class="clearfix"></div>

  <!-- Main Header -->
  <div class="col-md-12 nopadding">
    <div class="header-section style1 noborder pin-style">
      <div class="container">
        <div class="mod-menu">
          <div class="row">
            <div class="col-sm-2"> 
              <a href="#" title="" class="logo mar-4"> 
                <img src="images/logo/f-logo.png" alt=""> 
              </a> 
            </div>
            <div class="col-sm-10">
              <div class="main-nav">
                <ul class="nav navbar-nav top-nav">
                  <li class="search-parent"> 
                    <a href="javascript:void(0)" title="">
                      <i aria-hidden="true" class="fa fa-search"></i>
                    </a>
                    <div class="search-box">
                      <div class="content">
                        <div class="form-control">
                          <input type="text" placeholder="Type to search" />
                          <a href="#" class="search-btn">
                            <i aria-hidden="true" class="fa fa-search"></i>
                          </a> 
                        </div>
                        <a href="#" class="close-btn">x</a> 
                      </div>
                    </div>
                  </li>
                  <li class="cart-parent"> 
                    <a href="javascript:void(0)" title=""> 
                      <i aria-hidden="true" class="fa fa-shopping-cart"></i> 
                      <span class="number"> 4 </span> 
                    </a>
                    <div class="cart-box">
                      <div class="content">
                        <div class="row">
                          <div class="col-xs-8"> 2 item(s) </div>
                          <div class="col-xs-4 text-right"> <span>$99</span> </div>
                        </div>
                        <ul>
                          <li> 
                            <img src="images/cart-img1.jpg" alt=""> 
                            Jean & Teashirt <span>$30</span> 
                            <a href="#" title="" class="close-btn">x</a> 
                          </li>
                          <li> 
                            <img src="images/cart-img2.jpg" alt=""> 
                            Jean & Teashirt <span>$30</span> 
                            <a href="#" title="" class="close-btn">x</a> 
                          </li>
                        </ul>
                        <div class="row">
                          <div class="col-xs-6"> 
                            <a href="#" title="View Cart" class="btn btn-block btn-warning">View Cart</a> 
                          </div>
                          <div class="col-xs-6"> 
                            <a href="#" title="Check out" class="btn btn-block btn-primary">Check out</a> 
                          </div>
                        </div>
                      </div>
                    </div>
                  </li>
                  <li class="visible-xs menu-icon"> 
                    <a href="javascript:void(0)" class="navbar-toggle collapsed" data-toggle="collapse" data-target="#menu" aria-expanded="false"> 
                      <i aria-hidden="true" class="fa fa-bars"></i> 
                    </a> 
                  </li>
                </ul>
                <div id="menu" class="collapse">
                  <ul class="nav navbar-nav">
                    <li class="mega-menu six-col active"> 
                      <a href="#">Home</a> <span class="arrow"></span>
                    </li>
                    <li class="right"> <a href="#">Pages</a> <span class="arrow"></span></li>
                    <li class="right"> <a href="#">Features</a> <span class="arrow"></span></li>
                    <li class="right"> <a href="#">Portfolio</a> <span class="arrow"></span></li>
                    <li class="right"> <a href="#">Shortcodes</a> <span class="arrow"></span></li>
                    <li class="right"> <a href="#">Blog</a> <span class="arrow"></span></li>
                    <li class="right"> <a href="#">Shop</a> <span class="arrow"></span></li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'AppHeader',
};
</script>

<style scoped>
/* Aquí van los estilos específicos para el encabezado */
</style>
