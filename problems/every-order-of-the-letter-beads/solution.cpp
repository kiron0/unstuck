#include <iostream>
#include <map>
#include <string>
#include <vector>
using namespace std;

map<char, int> counts;
vector<string> words;
string word;
size_t length;

void build() {
    if (word.size() == length) {
        words.push_back(word);
        return;
    }
    for (auto& [letter, left] : counts) {
        if (left == 0) continue;
        left--;
        word.push_back(letter);
        build();
        word.pop_back();
        left++;
    }
}

int main() {
    string beads;
    cin >> beads;
    length = beads.size();
    for (char letter : beads) counts[letter]++;
    build();
    cout << words.size() << "\n";
    for (const string& item : words) cout << item << "\n";
}
