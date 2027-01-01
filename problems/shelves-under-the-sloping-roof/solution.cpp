#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> lengths(n);
    for (int& length : lengths) cin >> length;
    long long swaps = 0;
    for (int place = 0; place < n; place++) {
        auto start = lengths.begin() + place;
        auto from = find_if(start, lengths.end(), [&](int length) { return length <= place; });
        if (from == lengths.end()) {
            cout << "-1\n";
            return 0;
        }
        swaps += from - start;
        rotate(start, from, from + 1);
    }
    cout << swaps << "\n";
}
