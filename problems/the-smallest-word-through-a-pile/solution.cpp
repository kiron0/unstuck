#include <bits/stdc++.h>
using namespace std;

int main() {
    string row;
    cin >> row;
    array<int, 27> left{};
    for (char letter : row) left[letter - 'a']++;
    left[26] = 1;

    string pile, word;
    int smallest = 0;
    for (char letter : row) {
        pile.push_back(letter);
        left[letter - 'a']--;
        while (left[smallest] == 0) smallest++;
        while (!pile.empty() && pile.back() - 'a' <= smallest) {
            word.push_back(pile.back());
            pile.pop_back();
        }
    }
    cout << word << '\n';
}
