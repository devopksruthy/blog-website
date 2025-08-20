import { title } from "process";
import Card from "../shared/card/card";

export default function Blogs() {
    const projects = [
        {
            id: '1',
            title: 'News Raavan',
            description: 'News listing and transcript creating site.',
            button: {
                label: 'Know more',
                link: '/contact-us'
            },
            image: '/project_1.jpg'
        },
        {
            id:'2',
            title: 'News Raavan',
            description: 'News listing and transcript creating site.',
            button: {
                label: 'Know more',
                link: '/contact-us'
            },
            image: '/project_2.jpg'
        },
         {
            id: '3',
            title: 'News Raavan',
            description: 'News listing and transcript creating site.',
            button: {
                label: 'Know more',
                link: '/contact-us'
            },
            image: '/project_1.jpg'
        },
         {
            id: '4',
            title: 'News Raavan',
            description: 'News listing and transcript creating site.',
            button: {
                label: 'Know more',
                link: '/contact-us'
            },
            image: '/project_2.jpg'
        },
         {
            id: '5',
            title: 'News Raavan',
            description: 'News listing and transcript creating site.',
            button: {
                label: 'Know more',
                link: '/contact-us'
            },
            image: '/project_1.jpg'
        },
         {
            id: '6',
            title: 'News Raavan',
            description: 'News listing and transcript creating site.',
            button: {
                label: 'Know more',
                link: '/contact-us'
            },
            image: '/project_2.jpg'
        }
    ]
    return (
        <div>
            <h3 className="text-7xl text-center my-8 text-[burlywood] underline">Blogs</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 p-4">
              <div>Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur, from a Lorem Ipsum passage, and going through the cites of the word in classical literature, discovered the undoubtable source. Lorem Ipsum comes from sections 1.10.32 and 1.10.33 of "de Finibus Bonorum et Malorum" (The Extremes of Good and Evil) by Cicero, written in 45 BC. This book is a treatise on the theory of ethics, very popular during the Renaissance. The first line of Lorem Ipsum, "Lorem ipsum dolor sit amet..", comes from a line in section 1.10.32.Where does it come from?

              </div>
                <div className="text-white">Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur, from a Lorem Ipsum passage, and going through the cites of the word in classical literature, discovered the undoubtable source. Lorem Ipsum comes from sections 1.10.32 and 1.10.33 of "de Finibus Bonorum et Malorum" (The Extremes of Good and Evil) by Cicero, written in 45 BC. This book is a treatise on the theory of ethics, very popular during the Renaissance. The first line of Lorem Ipsum, "Lorem ipsum dolor sit amet..", comes from a line in section 1.10.32.Where does it come from?

              </div>
               <div className="text-white">Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur, from a Lorem Ipsum passage, and going through the cites of the word in classical literature, discovered the undoubtable source. Lorem Ipsum comes from sections 1.10.32 and 1.10.33 of "de Finibus Bonorum et Malorum" (The Extremes of Good and Evil) by Cicero, written in 45 BC. This book is a treatise on the theory of ethics, very popular during the Renaissance. The first line of Lorem Ipsum, "Lorem ipsum dolor sit amet..", comes from a line in section 1.10.32.Where does it come from?

              </div> <div >Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur, from a Lorem Ipsum passage, and going through the cites of the word in classical literature, discovered the undoubtable source. Lorem Ipsum comes from sections 1.10.32 and 1.10.33 of "de Finibus Bonorum et Malorum" (The Extremes of Good and Evil) by Cicero, written in 45 BC. This book is a treatise on the theory of ethics, very popular during the Renaissance. The first line of Lorem Ipsum, "Lorem ipsum dolor sit amet..", comes from a line in section 1.10.32.Where does it come from?

              </div>
            </div>
            <div className="mt-10 mt-sm-2 p-4 flex justify-center">

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-4">
                    {
                        projects.map((project,index)=> (
                            <Card key={index+title} id={project.id} title={project.title} description={project.description} image={project.image} button={project.button} />
                        )
                        )
                    }
                </div>

            </div>
        </div>
    )
}