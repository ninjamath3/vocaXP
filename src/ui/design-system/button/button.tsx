import clsx from "clsx";
import Link from "next/link";

interface Props {
  size?: "small" | "medium" | "large";
  theme?: "green-2" | "green" | "blue-2" | "blue" | "orange" | "red"| "purple";
  variant?: "abled" | "transparent" | "outline" | "disabled";
  disabled?: boolean;
  isLoading?: boolean;
  children?: React.ReactNode;
  className?:string,
  baseUrl?:string,
  type?:"button"|"submit",
  action?:Function,
}

export const Button = ({
  size = "medium",
  theme = "green",
  variant = "abled",
  disabled,
  isLoading,
  children,
  className,
  baseUrl,
  type="button",
  action=()=>{},
}: Props) => {
  let variantStyle: string = "", sizeStyle: string = "", themeStyle:string="";

  switch (variant) {
    case "abled":
      variantStyle = `text-white rounded`;

      switch (theme) {
        case "green-2":
            themeStyle="bg-green-2 hover:bg-green-2/75";
            break;

        case "green":
            themeStyle="bg-green hover:bg-green/75";
            break;

        case "blue-2":
            themeStyle="bg-blue-2 hover:bg-blue-2/75";
            break;

        case "blue":
            themeStyle="bg-blue hover:bg-blue/75";
            break;

        case "orange":
            themeStyle="bg-orange hover:bg-orange/75";
            break;

        case "red":
            themeStyle="bg-red hover:bg-red/75";
            break;

        case "purple":
            themeStyle="bg-purple-4 hover:bg-purple-4/75";
            break;
      }
      break;

    case "transparent":
      variantStyle = `text-white rounded `;
      switch (theme) {
        case "green-2":
            themeStyle="bg-green-2/50 hover:bg-green-2/75";
            break;

        case "green":
            themeStyle="bg-green/50 hover:bg-green/75";
            break;

        case "blue-2":
            themeStyle="bg-blue-2/50 hover:bg-blue-2/75";
            break;

        case "blue":
            themeStyle="bg-blue/50 hover:bg-blue/75";
            break;

        case "orange":
            themeStyle="bg-orange/50 hover:bg-orange/75";
            break;

        case "red":
            themeStyle="bg-red/50 hover:bg-red/75";
            break;
      }
      break;

    case "outline":
      variantStyle = `bg-white hover:bg-gray-400/50 border border-gray-500 text-gray-900 rounded`;
      break;

    case "disabled":
      variantStyle = "bg-gray-400 border border-gray-500 text-gray-600 rounded cursor-not-allowed";
      break;
  }

  switch (size) {
    case "small":
      sizeStyle = "text-sm font-medium px-[14px] py-[12py]";
      break;

    case "medium":
      sizeStyle = "text-caption-1 font-medium px-[18px] py-[15py]";
      break;

    case "large":
      sizeStyle = "text-caption-2 font-medium px-[22px] py-[18py]";
      break;
  }

  const handleClick=()=>{
    if (action){
      action();
    }
  }

  const buttonElement=(
    <button
    type={type}
    className={clsx(variantStyle, sizeStyle,themeStyle,className)}
    onClick={handleClick}
    disabled={disabled}
    >
    {children}
  </button>
  );

  
  if (baseUrl){
      return <Link href={baseUrl}>{buttonElement}</Link>;
  }

  return buttonElement;
};
