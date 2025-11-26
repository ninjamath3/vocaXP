import { Container } from "@/ui/components/container/container";
import { Typography } from "@/ui/design-system/typography/typography";

export const TabFirstLine=()=>{
    return(
        <>
            <Container isFlex={true}>
                <Container isFlex={true} isWeightFull={false} className="bg-pink-2 w-[215px] h-[70px] justify-center border border-black-3/70  border-r-0">
                    <Typography variant="body-lg" component="div" className="font-jakarta flex items-center text-black-2">
                        Wordseeker
                    </Typography>
                </Container>

                <Container isFlex={true} isWeightFull={false} className="bg-yellow-2 w-[207px] h-[70px] justify-center border border-black-3/70 border-r-0">
                    <Typography variant="body-lg" component="div" className="font-jakarta flex items-center text-black-2">
                        Date
                    </Typography>
                </Container>

                <Container isFlex={true} isWeightFull={false} className="bg-blue-3 w-[901px] h-[70px]  justify-center border border-black-3/70  border-r-0">
                    <Typography variant="body-lg" component="div" className="font-jakarta flex items-center text-black-2">
                        Message
                    </Typography>
                </Container>
                

                <Container isFlex={true} isWeightFull={false} className="bg-green-6 w-[150.5px] h-[70px] justify-center border border-black-3/70">
                    <Typography variant="body-lg" component="div" className="font-jakarta flex items-center text-black-2">
                        Lu
                    </Typography>
                </Container>
            </Container>
        </>
    )
}

