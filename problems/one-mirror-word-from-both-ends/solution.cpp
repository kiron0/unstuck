#include <algorithm>
#include <iostream>
#include <string>
#include <vector>
using namespace std;

string mirror_start(const string& text) {
    string joined = text + "#" + string(text.rbegin(), text.rend());
    vector<int> shared(joined.size());
    for (size_t i = 1; i < joined.size(); i++) {
        int length = shared[i - 1];
        while (length > 0 && joined[i] != joined[length]) length = shared[length - 1];
        if (joined[i] == joined[length]) length++;
        shared[i] = length;
    }
    return text.substr(0, shared.back());
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string word;
    cin >> word;
    int n = word.size(), equal = 0;
    while (equal < n - 1 - equal && word[equal] == word[n - 1 - equal]) equal++;

    string middle = word.substr(equal, n - 2 * equal);
    string front = mirror_start(middle);
    string back = mirror_start(string(middle.rbegin(), middle.rend()));
    string inner = front;
    if (back.size() > front.size() || (back.size() == front.size() && back < front)) inner = back;
    cout << word.substr(0, equal) << inner << word.substr(n - equal) << "\n";
}
