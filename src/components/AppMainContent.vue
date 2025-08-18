<template>
  <!-- Sección de características principales (las 3 cajas) -->
  <section>
    <div class="container">
      <div class="row no-gutter">
        <div class="col-md-4">
          <div class="en-feature-box-1 border-right">
            <div class="icon-plain-msmall center white"><br/>
              <span class="icon-pencil"></span>
            </div>
            <br/>
            <h2 class="roboto-slab text-white">Quality and Standards</h2>
            <p>Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Suspendisse et justo. Praesent mattis commodo augue.</p>
            <br/>
            <a class="read-more gyellow-2" href="#">
              Read More &nbsp;<i class="fa fa-long-arrow-right" aria-hidden="true"></i>
            </a>
          </div>
        </div>
        <!--end item-->
        
        <div class="col-md-4">
          <div class="en-feature-box-1 border-right">
            <div class="icon-plain-msmall center white"><br/>
              <span class="icon-laptop"></span>
            </div>
            <br/>
            <h2 class="roboto-slab text-white">Apply online courses</h2>
            <p>Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Suspendisse et justo. Praesent mattis commodo augue.</p>
            <br/>
            <a class="read-more gyellow-2" href="#">
              Read More &nbsp;<i class="fa fa-long-arrow-right" aria-hidden="true"></i>
            </a>
          </div>
        </div>
        <!--end item-->
        
        <div class="col-md-4">
          <div class="en-feature-box-1">
            <div class="icon-plain-msmall center white"><br/>
              <span class="icon-layers"></span>
            </div>
            <br/>
            <h2 class="roboto-slab text-white">Parents and careers</h2>
            <p>Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Suspendisse et justo. Praesent mattis commodo augue.</p>
            <br/>
            <a class="read-more gyellow-2" href="#">
              Read More &nbsp;<i class="fa fa-long-arrow-right" aria-hidden="true"></i>
            </a>
          </div>
        </div>
        <!--end item--> 
      </div>
    </div>
  </section>
  <div class="clearfix"></div>
  <!-- end section -->

  <!-- Sección Popular Courses -->
 <section class="sec-padding section-light">
    <div class="container">
      <div class="row">
        <div class="col-xs-12 nopadding">
          <div class="sec-title-container less-padding-3 text-center">
            <h4 class="uppercase font-weight-7 less-mar-1 roboto-slab">Popular News</h4>
            <div class="clearfix"></div>
            <div class="en-title-line-1"></div>
          </div>
        </div>
        <div class="clearfix"></div>
        <!--end title-->

        <!-- Mostrar las noticias -->
        <div v-for="newsItem in news" :key="newsItem.id" class="col-md-3 col-sm-6 col-xs-12">
          <div class="en-feature-box-2 margin-bottom">
            <div class="img-box">
              <div class="price-badge">29$</div>
              <img :src="'/images/' + newsItem.image" alt="" class="img-responsive" /> 
            </div>
            <div class="text-box padding-4">
              <div class="author text-center">
                <div class="imgbox-tiny center round overflow-hidden">
                  <img :src="'/images/' + newsItem.authorImage" alt="" class="img-responsive"/>
                </div>
                <p class="nopadding text-gyellow">{{ newsItem.author }}</p>
              </div>
              <br/>
              <h5 class="roboto-slab less-mar-1">
                <a href="#">{{ newsItem.title }}</a>
              </h5>
              <div class="blog-post-info">
                <span><i class="fa fa-user"></i> By {{ newsItem.author }}</span>
                <span><i class="fa fa-comments-o"></i> 15</span>
              </div>
              <br/>
              <p>{{ newsItem.content }}</p>
            </div>
          </div>
        </div>
        <!--end item-->
      </div>
    </div>
  </section>
  <div class="clearfix"></div>
  <!-- end section -->

  <!-- Sección Online Courses -->
  <section class="sec-padding">
    <div class="container">
      <div class="row">
        <div class="col-md-6 col-sm-12 col-xs-12 margin-bottom">
          <div class="col-xs-12 nopadding">
            <div class="sec-title-container less-padding-4 text-left">
              <h4 class="uppercase font-weight-7 less-mar-1 roboto-slab">online courses</h4>
              <div class="clearfix"></div>
              <div class="en-title-line-1 align-left"></div>
            </div>
          </div>
          <div class="clearfix"></div>
          <!--end title-->
          
          <p>Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Suspendisse et justo. Praesent mattis commodo augue. Aliquam ornare hendrerit augue. Cras tellus.</p>
          <p>Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Suspendisse et justo. Praesent mattis commodo augue. Aliquam ornare hendrerit augue.</p>
          <div class="clearfix"></div>
          <br/>
          <a class="btn btn-dark-3" href="#">Read more</a>
        </div>
        <!--end item-->
        
        <div class="col-md-6 col-sm-12 col-xs-12">
          <div class="rev_slider_wrapper fullscreen-container" data-alias="agency-website" id="rev_slider_280_1_wrapper" style="background-color:#222222;padding:0px;"> 
            <!-- Video placeholder o imagen -->
            <div style="height: 400px; background: #333; display: flex; align-items: center; justify-content: center; color: white;">
              <div style="text-align: center;">
                <div class="tp-caption Agency-PlayBtn rev-btn" style="background: rgba(255,255,255,0.1); border-radius: 50%; width: 75px; height: 75px; display: flex; align-items: center; justify-content: center; margin: 0 auto 10px;">
                  <i class="fa fa-play" style="color: #fff; font-size: 24px;"></i>
                </div>
                <div style="color: #ff6700;">Vimeo Froogaloop could not be loaded !</div>
              </div>
            </div>
          </div>
        </div>
        <!--end item --> 
      </div>
    </div>
  </section>
  <div class="clearfix"></div>
  <!-- end section -->

  <!-- Sección Register Now -->
  <section class="parallax-28">
    <div class="container-fluid nopadding">
      <div class="parallax-overlay bg-opacity-8">
        <div class="container sec-tpadding-3 sec-bpadding-3">
          <div class="row">
            <div class="col-md-8 col-centered text-center">
              <div class="col-xs-12 text-center">
                <div class="sec-title-container less-padding-6 text-center">
                  <h3 class="roboto-slab uppercase font-weight-5 less-mar-1 text-white">register now for free online courses</h3>
                  <div class="clearfix"></div>
                </div>
              </div>
              <div class="clearfix"></div>
              <!--end title-->
              
              <p>Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Suspendisse et justo. Praesent mattis commodo augue. Aliquam ornare hendrerit augue.</p>
              <br/>
              <a class="btn btn-gyellow-2 btn-medium uppercase" href="#">Read more</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  <div class="clearfix"></div>
  <!--end section-->
</template>

<script>
//import axios from 'axios';

export default {
  name: 'AppMainContent',
  data() {
    return {
      news: [],
    };
  },
  mounted() {
    this.fetchNews();
  },
  methods: {
    async fetchNews() {
      try {
        const response = await this.$axios.get('/news');
        this.news = response.data;
      } catch (error) {
        console.error('Error al obtener las noticias:', error);
        // Si hay error 401, redirigir al login
        if (error.response && error.response.status === 401) {
          localStorage.removeItem('token');
          this.$router.push('/login');
        }
      }
    },
  },
};
</script>

<style scoped>
/* Estilos específicos para el contenido principal */
</style>
