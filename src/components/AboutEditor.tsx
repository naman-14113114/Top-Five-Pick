import Link from "next/link";
import { BrandMark } from "./BrandLogo";
interface AboutEditorProps { name?: string; role?: string; bio?: string; avatarUrl?: string; }
export function AboutEditor({ name = "Top Five Pick", bio = "UK-focused desk-research comparisons operated by Naman Kharbanda, with AI-assisted drafting." }: AboutEditorProps) {
  return <section className="w-full py-8 my-8 text-center"><div className="max-w-2xl mx-auto px-4 space-y-3.5"><h2 className="text-sm sm:text-base font-bold text-slate-900">About the Publisher</h2><div className="flex justify-center"><BrandMark size={56} /></div><p className="font-bold text-sm text-slate-900">{name}</p><p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{bio}</p><Link href="/about" className="inline-block text-xs font-semibold text-blue-600 hover:underline">Publisher and research information →</Link></div></section>;
}
export default AboutEditor;
