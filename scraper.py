#!/usr/bin/env python3
# -*- coding: utf-8 -*-
import requests
from bs4 import BeautifulSoup
import os
import json

def scrape_website(url):
    """爬取网站内容"""
    headers = {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
        'Accept-Language': 'zh-CN,zh;q=0.9,en;q=0.8',
        'Accept-Encoding': 'gzip, deflate, br',
        'Connection': 'keep-alive',
        'Upgrade-Insecure-Requests': '1',
        'Sec-Fetch-Dest': 'document',
        'Sec-Fetch-Mode': 'navigate',
        'Sec-Fetch-Site': 'none',
        'Cache-Control': 'max-age=0'
    }
    
    try:
        response = requests.get(url, headers=headers, timeout=30)
        response.encoding = 'utf-8'
        return response.text
    except Exception as e:
        print(f"爬取失败: {e}")
        return None

def parse_html(html_content):
    """解析HTML内容"""
    if not html_content:
        return None
    
    soup = BeautifulSoup(html_content, 'html.parser')
    
    # 提取关键信息
    data = {
        'title': soup.title.string if soup.title else '',
        'meta_description': '',
        'styles': [],
        'scripts': [],
        'content': str(soup.body) if soup.body else '',
        'full_html': html_content
    }
    
    # 提取meta描述
    meta_desc = soup.find('meta', attrs={'name': 'description'})
    if meta_desc:
        data['meta_description'] = meta_desc.get('content', '')
    
    # 提取样式
    for style in soup.find_all('style'):
        data['styles'].append(style.string)
    
    for link in soup.find_all('link', rel='stylesheet'):
        data['styles'].append(link.get('href', ''))
    
    # 提取脚本
    for script in soup.find_all('script'):
        if script.get('src'):
            data['scripts'].append(script.get('src'))
        elif script.string:
            data['scripts'].append(script.string)
    
    return data

if __name__ == '__main__':
    url = 'https://lovecode.asia/'
    print(f"正在爬取 {url}...")
    
    html = scrape_website(url)
    if html:
        data = parse_html(html)
        with open('scraped_data.json', 'w', encoding='utf-8') as f:
            json.dump(data, f, ensure_ascii=False, indent=2)
        print("爬取完成，数据已保存到 scraped_data.json")
        
        # 保存原始HTML
        with open('scraped_page.html', 'w', encoding='utf-8') as f:
            f.write(html)
        print("原始HTML已保存到 scraped_page.html")
    else:
        print("无法访问网站，将基于网站信息创建类似结构的网站")
