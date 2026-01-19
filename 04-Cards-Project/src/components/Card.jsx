import {Bookmark} from 'lucide-react'


function Card(props){
    return (
        <div>
        <div className="card">
        <div className= "top">
          <img src="https://www.hatchwise.com/wp-content/uploads/2022/08/Amazon-Logo-2000-present-1024x576.jpeg" alt=""/>
          <button><Bookmark /></button>
        </div>

        <div className="center">
          <h3>Amazon <span>5 days Ago</span></h3>
          <h2>Senior UI/UX Designer</h2>

          <div>
            <h4>Part Time</h4>
            <h4>Remote</h4>
          </div>
        </div>
        <div className="bottom">
          <div>
            <div>
              <h3>$120/hr</h3>
              <p>Mumbai, India</p>
            </div>
          </div>
          <button>Apply Now</button>
        </div>
      </div>
      </div>
    )
};

export default Card;