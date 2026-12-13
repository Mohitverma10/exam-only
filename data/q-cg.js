(window.QUIZ=window.QUIZ||{}).cg={
'1-1':[
['Which display draws the screen line by line from a frame buffer?',['Raster scan','Random scan','Storage tube','Plotter'],'Raster = TV jaisa.'],
['Interlacing means:',['Drawing odd lines first, then even lines','Using two monitors','Increasing resolution','Printing in colour'],'Flicker kam karne ke liye.']],
'1-2':[
['Which printer uses a drum, toner and heat?',['Laser printer','Dot matrix printer','Inkjet printer','Pen plotter'],'Laser.'],
['A line that stretches as you move the cursor uses the:',['Rubber-band technique','Dragging technique','Gravity field','Inking'],'Rubber band.']],
'2-1':[
['In DDA, the number of steps is:',['max(|dx|, |dy|)','dx + dy','min(|dx|, |dy|)','dx × dy'],'Bada difference.'],
['The main drawback of DDA is:',['Floating-point arithmetic and rounding','It draws nothing','It only draws circles','It needs a printer'],'Float aur rounding slow hain.']],
'2-2':[
['For Bresenham’s line with 0 < m < 1, the initial decision parameter is:',['2dy − dx','dx − dy','1 − r','3 − 2r'],'p₀ = 2dy − dx.'],
['If pₖ < 0 in Bresenham’s line algorithm, the next point is:',['(x+1, y)','(x+1, y+1)','(x, y+1)','(x−1, y)'],'Negative = y same rahega.']],
'2-3':[
['The initial decision parameter in the midpoint circle algorithm is:',['1 − r','2dy − dx','3 − 2r','r²'],'Midpoint: 1 − r. Bresenham circle: 3 − 2r.'],
['A circle has how many-way symmetry?',['8','4','2','16'],'8 octants.']],
'2-4':[
['A Bezier curve always passes through:',['The first and last control points','All control points','No control points','Only the middle control points'],'Pehle aur aakhri point se.'],
['Which curve gives local control?',['B-spline','Bezier','A straight line','A circle'],'B-spline.']],
'3-1':[
['Why do we use homogeneous coordinates (x, y, 1)?',['So translation can also be done by matrix multiplication','To add colours','To save memory','To speed up printers'],'Sab transformations matrix ban jaati hain.'],
['The inverse of rotation R(θ) is:',['R(−θ)','R(2θ)','S(θ)','T(θ)'],'Ulta ghumao.']],
'3-2':[
['Rotate P(4, 3) by 90° anticlockwise about (2, 2). The result is:',['(1, 4)','(4, 1)','(3, 4)','(2, 5)'],'Translate (2, 1) → rotate (−1, 2) → back (1, 4).'],
['Rotation about a fixed point uses which sequence?',['Translate to origin, rotate, translate back','Rotate, scale, reflect','Scale, translate, shear','Reflect, rotate, scale'],'T · R · T⁻¹.']],
'3-3':[
['In which projection do distant objects look smaller?',['Perspective','Orthographic','Oblique','Isometric'],'Perspective.'],
['Front, top and side views of a machine part are:',['Orthographic projections','Perspective projections','Ray-traced images','Clipping windows'],'Engineering drawing.']],
'4-1':[
['In Cohen-Sutherland, both endpoint codes are 0000. The line is:',['Completely inside, so accept','Completely outside, so reject','Partly inside, so clip','Invalid'],'0000 = window ke andar.'],
['If the logical AND of the two region codes is not 0000, the line is:',['Completely outside, so reject','Completely inside','Partly visible','A single point'],'Dono ek hi taraf bahar.']],
'4-2':[
['Which method stores a depth value for every pixel?',['Z-buffer','Painter’s algorithm','DDA','Apriori'],'Depth buffer.'],
['Which shading interpolates normals and computes lighting per pixel?',['Phong shading','Gouraud shading','Flat shading','Wireframe'],'Phong.']],
'4-3':[
['Printers mainly use which colour model?',['CMY / CMYK','RGB','YIQ','HSV'],'Subtractive model.'],
['In the YIQ model, Y represents:',['Luminance (brightness)','Yellow','Hue','Saturation'],'Black-and-white TV sirf Y use karta tha.']],
'5-1':[
['MCI is used to:',['Control multimedia devices with commands like play and stop','Connect hard disks','Compress images','Design web pages'],'Media Control Interface.'],
['SCSI is mainly an:',['Interface for connecting several devices','Colour model','Image file format','Printer type'],'Small Computer System Interface.']],
'5-2':[
['Which format stores music as instructions, not recorded sound?',['MIDI','MPEG','JPEG','TIFF'],'MIDI.'],
['JPEG compression is:',['Lossy','Always lossless','Not compression','Only for text'],'Lossy, DCT based.']]
};
