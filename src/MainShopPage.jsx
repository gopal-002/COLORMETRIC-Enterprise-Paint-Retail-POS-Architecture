import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

function MainShopPage() {
    return (
        <div className="font-sans text-slate-900">
            {/* --- HERO SECTION --- */}
            <section>
                <div className="relative overflow-hidden mx-auto h-screen bg-[#ca8a04] bg-[radial-gradient(circle,_#facc15_17%,_#a16207_100%)]">
                    {/* Decorative Background Elements */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] border-[1.5px] border-white/40 rounded-full animate-[pulse_8s_infinite]"></div>
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[450px] h-[450px] bg-white/5 rounded-full shadow-[inset_0_0_75px_rgba(255,255,255,0.1)] border border-white/30"></div>
                    
                    <div className="2xl:container mx-auto h-screen relative z-10">
                        <div className="w-[90%] mx-auto grid grid-cols-1 h-screen">
                            <div className="flex flex-col items-center justify-center -translate-y-10">
                                <img 
                                    src="https://ik.imagekit.io/r2x0lvxn5/project/WhatsApp_Image_2026-02-07_at_1.41.13_PM-removebg-preview.png" 
                                    alt="Royal Paints Logo" 
                                    className="h-80 mb-4" 
                                />
                                <h1 className="text-[#1a0555] text-5xl font-black drop-shadow-2xl text-center">ROYAL PAINTS</h1>
                                <p className="text-[#545349] mt-2 text-[18px] font-bold tracking-widest text-center">BY GLOBAL WALLTECH</p>
                                
                                <div className="mt-6 space-y-2">
                                    <p className="text-white text-4xl font-black drop-shadow-lg text-center">TRANSFORM</p>
                                    <p className="text-[#1a0555] text-4xl font-black drop-shadow-lg text-center">YOUR WORLD</p>
                                </div>
                                
                                <p className="text-[#545349] max-w-md m-6 text-[17px] font-semibold text-center italic">
                                    "Bringing vibrant life and lasting protection to every wall we touch."
                                </p>

                                <Link to="/explore" className="bg-white drop-shadow-2xl hover:-translate-y-1 transition-transform m-4 px-10 py-3 rounded-full text-yellow-600 font-bold text-[18px]">
                                    Explore Now
                                </Link>
                            </div>                
                        </div>
                    </div>
                </div>
            </section>

            {/* --- GALLERY SECTION --- */}
            <section className="py-4 bg-slate-50">
                <div className="2xl:container mx-auto px-1">
                    <div className=" mx-auto shadow-2xl p-8 bg-white rounded-2xl">
                        <h2 className="text-[#1a0555] text-3xl font-black mb-2">Paint your Home with Vibrant colours</h2>
                        <p className="text-[#ebca25] text-xl font-bold mb-8 uppercase tracking-tighter">Living Room Excellence</p>
                        
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
                            <img src="https://ik.imagekit.io/sz9nhoskw/PAINT%20SHOP/713638678030566579925.png_aio=w-768;?" alt="Living Room 1" className="h-80 w-full object-cover rounded-md shadow-lg hidden lg:block" />
                            <img src="https://ik.imagekit.io/sz9nhoskw/PAINT%20SHOP/yellow-and-blue-wall-colour-combination_0_1200.jpg.webp" alt="Living Room 2" className="h-80 w-full object-cover rounded-md shadow-lg" />
                            <img src="https://ik.imagekit.io/sz9nhoskw/PAINT%20SHOP/5c7e5f3f07f625fe108f1a0e0dbbfa53.jpg?updatedAt=1777115611309" alt="Living Room 3" className="h-80 w-full object-cover rounded-md shadow-lg hidden lg:block" />
                        </div>

                        {/* Secondary Rooms Grid */}
                        <div className="mt-12 border-t pt-5">
                            <h3 className="text-[#1a0555] text-2xl font-bold mb-8">Sweet Home-Decor Paints</h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                                <div className="space-y-3">
                                    <p className="text-[#cc27ab] font-bold text-lg">Kitchen</p>
                                    <img src="https://ik.imagekit.io/sz9nhoskw/PAINT%20SHOP/Image_20by_20Free_20Space_20Intent.jpg_width=680&height=1020&name=Image_20by_20Free_20Space_20Intent.jpg" alt="Kitchen" className="h-96 w-full rounded-md shadow-md" />
                                </div>
                                <div className="space-y-3">
                                    <p className="text-[#b72dbc] font-bold text-lg">Bedroom</p>
                                    <img src="https://ik.imagekit.io/sz9nhoskw/PAINT%20SHOP/pastel-colour-schemes-for-childrens-bedroom.webp?" alt="Bedroom" className="h-96 w-full object-cover rounded-md shadow-md" />
                                </div>
                                <div className="space-y-3">
                                    <p className="text-[#de873b] font-bold text-lg">Kids Room</p>
                                    <img src="https://ik.imagekit.io/sz9nhoskw/PAINT%20SHOP/cute-childs-room-interior-beautiful-600nw-2018168174.webp" alt="Kids Room" className="h-96 w-full rounded-md shadow-md" />
                                </div>
                                <div className="space-y-3">
                                    <p className="text-[#38ced1] font-bold text-lg">Balcony</p>
                                    <img src="https://ik.imagekit.io/sz9nhoskw/PAINT%20SHOP/1718092398466-a8fe16.jpeg" alt="Balcony" className="h-96 w-full rounded-md shadow-md" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* --- CALCULATOR SECTION --- */}
            <section className="py-4 bg-white">
                <div className="2xl:container mx-auto px-4">
                    <div className=" mx-auto shadow-xl rounded-3xl bg-slate-50 border border-slate-100 p-8 md:p-12">
                        <h2 className="text-[#1a0555] text-3xl font-black mb-8">Print Your Receipt</h2>
                        <div className="flex flex-col md:flex-row items-center gap-12">
                            <img 
                                src="https://ik.imagekit.io/sz9nhoskw/PAINT%20SHOP/online-calculator.png" 
                                alt="Calculator Illustration" 
                                className="w-64 h-64 object-contain animate-bounce-slow" 
                            />
                            <div className="flex flex-col items-start">
                                <p className="text-[#545349] text-lg font-medium leading-relaxed mb-6">
                                    Ready to finalize your project? <br />
                                    Click here to calculate your total costs including GST and material pricing to generate your official estimate.
                                </p>
                                
                                {/* THE IMPORTANT ROUTER LINK */}
                                <Link to="/calculate" 
                                    className="bg-[#d39611] hover:bg-[#b07d0d] hover:-translate-y-1 transition-all shadow-lg rounded-full text-white font-bold text-xl px-10 py-3">
                                    Open Calculator
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/*----------Monthly Milestone----------*/}
            <section className="py-10 bg-white">
                <div className="2xl:container mx-auto px-4">
                   <div className="w-[97%] mx-auto mb-6">
                        <h1 className="text-[#1a0555] text-[26px] font-bold drop-shadow-xl py-5 text-center lg:text-left"> Explore Premium Stock Sourced & Success Margin</h1>
                        <div className="flex flex-col lg:flex-row items-start gap-8">
                            <div className="w-full lg:w-1/3 mt-5 mb-2 flex">
                                <img src="https://ik.imagekit.io/r2x0lvxn5/project/Painting-Basics.jpg" alt="Paint-Image"  className="w-full max-w-[400px] h-auto rounded-2xl shadow-lg object-cover"/>
                           </div>
                           <div className="w-full lg:w-2/3 flex flex-col justify-center text-center lg:text-left">
                                <p className="text-[#545349] text-[17px] font-semibold leading-relaxed mb-6">Success in every stroke. This month, we've helped transform over spaces with our premium emulsions and wall putty. Behind every rupee of profit is a story of a home renewed and a customer satisfied. Explore the performance metrics to see how we’re growing better with the highest quality stock in the market.</p>
                                <div className="relative z-50">
                                {/* Using Link instead of navigate for maximum reliability */}
                                    <Link to="/milestones" className="inline-block bg-[#d39611] hover:bg-[#b8820f] hover:-translate-y-1 transition-all duration-300 rounded-3xl text-white font-semibold text-[18px] px-8 py-3 shadow-lg text-center">
                                    Monthly Milestone
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* --- FOOTER --- */}
            <footer className="bg-[#dba126] py-16 text-[#1a0555]">
                <div className="2xl:container mx-auto px-4 text-center">
                    <img 
                        src="https://ik.imagekit.io/r2x0lvxn5/project/WhatsApp_Image_2026-02-07_at_1.41.13_PM-removebg-preview.png" 
                        alt="Logo" 
                        className="h-28 mx-auto mb-6" 
                    />
                    <h3 className="text-3xl font-black uppercase">Royal Paints</h3>
                    <p className="text-[#30302b] text-xl font-bold mt-2">By Global Walltech</p>
                    
                    <div className="mt-8 space-y-1 text-[#30302b] font-medium">
                        <p>NO: 670/4, Opposite to Sri Mahalakshmi Lodge,</p>
                        <p>Thirunelvali Bypass, Kovilpatti HO - 628501.</p>
                    </div>
                    
                    <div className="mt-4 pt-4 border-t border-white/20 text-sm opacity-60">
                        © 2026 Royal Paints. All Rights Reserved.
                    </div>
                </div>
            </footer>
        </div>
    );
}
export default MainShopPage;