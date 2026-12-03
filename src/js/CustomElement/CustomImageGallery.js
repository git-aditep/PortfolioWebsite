class ImageGallery extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    
    const div = document.createElement('div');
    const style = document.createElement('style');
    this.shadowRoot.appendChild(style);
    this.shadowRoot.appendChild(div);
    
    this.shadowRoot.innerHTML = `
      <style>
        .box img {
          width: 165px;
          height: 100%;
        }
        .imageSlide {
          position: absolute;
          top: 130px;
          left: 60px;
          width: 261px;
          height: 220px;
          margin: auto;
          padding: 5px;
        }
        .imageSlide img {
          width: 261px;
          height: 220px;
        }
        .closeImageSldie {
          all: unset;
          position: absolute;
          top: 230px;
          left: 250px;
          color: #05d9e8;
          font-size: 25px;
          cursor: pointer;
        }
        .content {
          opacity: 0;
          position: absolute;
          top: 0;
          left: 0;
          color: white;
          width: 100%;
          height: 100%;
          transition: all 400ms ease-out;
          text-align: center;
        }
        .box .content:hover {
          opacity: 0.8;
        }
        .box .content .text {
          margin-top: 80px;
          height: 0;
          opacity: 0.8;
          transition-duration: 0.4s;
        }
        .box .content:hover .text {
          opacity: 1;
          transform: translateY(1px);
        }
		.box {
			width: 100%;
			height: 100%;
			position: relative;
			display: block;
			cursor: pointer;
			padding-bottom: 20px;
			padding-top: 8px;
		}

		.box img {
			width: 100%;
			height: 100%;
		}

		/* Show Text onHover on Image */

		.content {
			opacity: 0;
			position: absolute;
			top: 0;
			left: 0;
			color: white;
			width: 100%;
			height: 100%;
			-webkit-transition: all 400ms ease-out;
			-moz-transition: all 400ms ease-out;
			-o-transition: all 400ms ease-out;
			-ms-transition: all 400ms ease-out;
			transition: all 400ms ease-out;
			text-align: center;
		}

		.box .content:hover {
			opacity: 0.8;
		}
		.box .content .text {
			margin-top: 80px;
			height: 0;
			opacity: 0.8;
			transition-duration: 0.4s;
		}
		.box .content:hover .text {
			opacity: 1;
			-ms-transform: translateY(1px);
			-o-transform: translateY(1px);
			-moz-transform: translateY(1px);
			-webkit-transform: translateY(1px);
			transform: translateY(1px);
		}
		.filterBox{
			position:absolute;
			top:10px;
			right:10px;
			margin:10px;
			z-index:1;
		}
      </style>
	  <figure class="box">
		<img loading="lazy" src="assets/images/work-image/item1.svg" alt="item1" />
		<figcaption class="content" onClick="showImageSlide(0)">
		  <div class="text">
			<h3>Number One</h3>
			<p>Description</p>
		  </div>
		</figcaption>
	  </figure>
	  <figure class="box">
		<img loading="lazy" src="assets/images/work-image/item2.svg" alt="item2" />
		<figcaption class="content" onClick="showImageSlide(1)">
		  <div class="text">
			<h3>Number Two</h3>
			<p>Description</p>
		  </div>
		</figcaption>
	  </figure>
	  <figure class="box">
		<img loading="lazy" src="assets/images/work-image/item3.svg" alt="item3" />
		<figcaption class="content" onClick="showImageSlide(2)">
		  <div class="text">
			<h3>Number Three</h3>
			<p>Description</p>
		  </div>
		</figcaption>
	  </figure>
	  <figure class="box">
		<img loading="lazy" src="assets/images/work-image/item4.svg" alt="item4" />
		<figcaption class="content" onClick="showImageSlide(3)">
		  <div class="text">
			<h3>Number Four</h3>
			<p>Description</p>
		  </div>
		</figcaption>
	  </figure>
	  <figure class="box">
		<img loading="lazy" src="assets/images/work-image/item5.svg" alt="item5" />
		<figcaption class="content" onClick="showImageSlide(4)">
		  <div class="text">
			<h3>Number Five</h3>
			<p>Description</p>
		  </div>
		</figcaption>
	  </figure>
	  <figure class="box">
		<img loading="lazy" src="assets/images/work-image/item6.svg" alt="item6" />
		<figcaption class="content" onClick="showImageSlide(5)">
		  <div class="text">
			<h3>Number Six</h3>
			<p>Description</p>
		  </div>
		</figcaption>
	  </figure>
	  <figure class="box">
		<img loading="lazy" src="assets/images/work-image/item7.svg" alt="item7" />
		<figcaption class="content" onClick="showImageSlide(6)">
		  <div class="text">
			<h3>Number Seven</h3>
			<p>Description</p>
		  </div>
		</figcaption>
	  </figure>
	  <figure class="box">
		<img loading="lazy" src="assets/images/work-image/item8.svg" alt="item8" />
		<figcaption class="content" onClick="showImageSlide(7)">
		  <div class="text">
			<h3>Number Eight</h3>
			<p>Description</p>
		  </div>
		</figcaption>
	  </figure>
	  <figure class="box">
		<img loading="lazy" src="assets/images/work-image/item9.svg" alt="item9" />
		<figcaption class="content" onClick="showImageSlide(8)">
		  <div class="text">
			<h3>Number Nine</h3>
			<p>Description</p>
		  </div>
		</figcaption>
	  </figure>
	  <figure class="box">
		<img loading="lazy" src="assets/images/work-image/item10.svg" alt="item10" />
		<figcaption class="content" onClick="showImageSlide(9)">
		  <div class="text">
			<h3>Number Ten</h3>
			<p>Description</p>
		  </div>
		</figcaption>
	  </figure>
	  <figure class="box">
		<img loading="lazy" src="assets/images/work-image/item11.svg" alt="item11" />
		<div class="content" onClick="showImageSlide(10)">
		  <div class="text">
			<h3>Number Eleven</h3>
			<p>Description</p>
		  </div>
		</div>
	  </figure>
	  <figure class="box">
		<img loading="lazy" src="assets/images/work-image/item12.svg" alt="item12" />
		<figcaption class="content" onClick="showImageSlide(11)">
		  <div class="text">
			<h3>Number Twelve</h3>
			<p>Description</p>
		  </div>
		</figcaption>
	  </figure>
    `;
  }
}

customElements.define('image-gallery', ImageGallery);