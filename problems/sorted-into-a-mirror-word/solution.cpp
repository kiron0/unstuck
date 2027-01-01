#include <algorithm>
#include <iostream>
#include <string>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string row;
    cin >> row;
    const int letters = 20;
    vector<int> first(1 << letters, -1);
    first[0] = 0;
    int bits = 0, longest = 0;

    for (int place = 1; place <= (int)row.size(); place++) {
        bits ^= 1 << (row[place - 1] - 'a');
        if (first[bits] >= 0) longest = max(longest, place - first[bits]);
        else first[bits] = place;
        for (int letter = 0; letter < letters; letter++) {
            int start = first[bits ^ (1 << letter)];
            if (start >= 0) longest = max(longest, place - start);
        }
    }
    cout << longest << "\n";
}
