#include <algorithm>
#include <iostream>
#include <string>
#include <vector>
using namespace std;

vector<int> left_in_box(26), points(26);
vector<string> words;
int best = 0;

void visit(size_t i, int sum) {
    best = max(best, sum);
    if (i == words.size()) return;
    int worth = 0;
    for (char letter : words[i]) {
        left_in_box[letter - 'a']--;
        worth += points[letter - 'a'];
    }
    bool enough = all_of(left_in_box.begin(), left_in_box.end(), [](int count) { return count >= 0; });
    if (enough) visit(i + 1, sum + worth);
    for (char letter : words[i]) left_in_box[letter - 'a']++;
    visit(i + 1, sum);
}

int main() {
    int n;
    string box;
    cin >> n >> box;
    for (char letter : box) left_in_box[letter - 'a']++;
    for (int& value : points) cin >> value;
    words.resize(n);
    for (string& word : words) cin >> word;
    visit(0, 0);
    cout << best << "\n";
}
