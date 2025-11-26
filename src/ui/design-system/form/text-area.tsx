import { FormsType } from "@/types/forms";
import { Container } from "@/ui/components/container/container";
import { useRef } from "react";
import { Typography } from "../typography/typography";
import clsx from "clsx";

interface Props {
    isLoading: boolean;
    placeholder: string;
    register: any;
    errors: any;
    errorMsg?: string;
    id: string;
    required?: boolean;
    isAutoCompleted?: boolean;
}

export const TextArea = ({
    isLoading = false,
    placeholder = "",
    register,
    errors,
    errorMsg,
    id,
    required=true,
    isAutoCompleted,
}: Props) => {
    const textareaRef = useRef<HTMLTextAreaElement>(null);

    const adjustTextareaHeight = () => {
        if (textareaRef.current) {
            textareaRef.current.style.height = "auto";
            textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
        }
    };

    return (
        <>
            <textarea
                ref={textareaRef}
                placeholder={placeholder}
                {...register(id, {
                    required: { value: required, message: errorMsg },
                })}
                rows={3}
                onChange={adjustTextareaHeight}
                style={{
                    overflow: "hidden",
                    resize: "none",
                    width: "100%",
                }}
                className={clsx
                    (errors[id]
                        
                        ? " placeholder-red-1 text-red-1"
                        : " placeholder-gray-600",
                        "w-full p-4 font-light border border-gray-500 rounded focus:outline-none focus:ring-1 focus:ring-primary"
                    )}
            />
            {(
                <Container isFlex={true} className="mt-4">
                    <Typography variant="caption4" component="div" theme="text-red-1">
                        <span>{errors[id]?.message}</span>
                    </Typography>
                </Container>
            )
            
            }
        </>
    );
};
